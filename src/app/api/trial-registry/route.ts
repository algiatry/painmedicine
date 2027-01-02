import { NextResponse } from "next/server";
import { getTrialRegistrySnapshot } from "@/lib/trials/clinicaltrials-api";

export const revalidate = 21600;

export async function GET() {
  try {
    const snapshot = await getTrialRegistrySnapshot();
    return NextResponse.json(snapshot, {
      headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" },
    });
  } catch {
    return NextResponse.json(
      {
        trials: [],
        dataTimestamp: null,
        checkedAt: new Date().toISOString(),
        source: "ClinicalTrials.gov API v2",
        warnings: ["The live registry could not be reached. Please try again later."],
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
