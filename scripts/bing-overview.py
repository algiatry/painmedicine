"""Summarize one Bing Search Performance Overview CSV locally, using calendar days."""

import argparse
import csv
from datetime import datetime
from pathlib import Path


def read_days(path):
    days = {}
    with path.open(newline="", encoding="utf-8-sig") as stream:
        reader = csv.DictReader(stream, strict=True)
        if not {"Date", "Clicks", "Impressions"}.issubset(reader.fieldnames or []):
            raise ValueError("Expected a Bing Search Performance Overview export with Date, Clicks and Impressions")
        for row in reader:
            try:
                date = datetime.strptime((row["Date"] or "").split(" ")[0], "%m/%d/%Y").date()
                clicks, impressions = int(row["Clicks"]), int(row["Impressions"])
                if min(clicks, impressions) < 0:
                    raise ValueError
            except (ValueError, TypeError) as exc:
                raise ValueError(f"Invalid date or count on line {reader.line_num}") from exc
            if date in days:
                raise ValueError(f"Duplicate date {date}")
            days[date] = clicks, impressions
    if not days:
        raise ValueError("No daily records")
    if (max(days) - min(days)).days + 1 != len(days):
        raise ValueError("Missing dates in export. Supply a continuous daily date range.")
    return sorted(days.items())


def report(days):
    yield "| Bing period | Start | End | Clicks | Impressions | CTR |"
    yield "| --- | --- | --- | ---: | ---: | ---: |"

    def row(label, window):
        clicks = sum(c for _, (c, _) in window)
        impressions = sum(i for _, (_, i) in window)
        ctr = f"{clicks / impressions:.2%}" if impressions else "—"
        return f"| {label} | {window[0][0]} | {window[-1][0]} | {clicks:,} | {impressions:,} | {ctr} |"

    yield row(f"All {len(days)} days", days)
    for n in (28, 7):
        if len(days) >= 2 * n:
            yield row(f"Previous {n} days", days[-2 * n:-n])
            yield row(f"Latest {n} days", days[-n:])
    yield ""
    yield "CTR uses total clicks divided by total impressions. The export contains no query or page breakdown."


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=Path)
    try:
        print(*report(read_days(parser.parse_args().export)), sep="\n")
    except (ValueError, csv.Error, OSError) as error:
        parser.error(str(error))
