// The public build report uses only rendered links. Search data stays local.
export function monthWindow(now, offset) {
  const boundary = delta => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset + delta, 1))
  return {
    startDate: boundary(0).toISOString().slice(0, 10),
    endDate: new Date(boundary(1).getTime() - 86400000).toISOString().slice(0, 10),
  }
}

const metrics = row => row
  ? [row.clicks, row.impressions, (100 * row.ctr).toFixed(2) + '%', row.position.toFixed(1)].join(' | ')
  : 'Unavailable | — | — | —'

export async function monthlyReport(query, referrers, now = new Date()) {
  const lines = [
    '# Google organic search',
    'Finalized web results for the last two complete calendar months. Recent days may lag.',
    'Brand filter excludes queries containing PainMedicine.com or painmedicine. Generic “pain medicine” is retained.',
    '', '| Month | Scope | Clicks | Impressions | CTR | Avg. position |',
    '| --- | --- | ---: | ---: | ---: | ---: |',
  ]
  for (const offset of [2, 1]) {
    const dates = monthWindow(now, offset)
    const run = options => query({ ...dates, type: 'web', dataState: 'final', ...options })
    const [total] = await run({})
    const [nonbrand] = await run({ dimensionFilterGroups: [{ filters: [{
      dimension: 'query', operator: 'excludingRegex', expression: '(?i)painmedicine|pain medicine[.]com',
    }] }] })
    const month = dates.startDate.slice(0, 7)
    lines.push(`| ${month} | All | ${metrics(total)} |`, `| ${month} | Estimated non-brand | ${metrics(nonbrand)} |`)
    if (offset !== 1) continue

    const pages = await run({ dimensions: ['page'], rowLimit: 25000 })
    const rows = new Map(pages.map(row => [row.keys[0], row]))
    lines.push('', '## Latest complete month opportunities', '',
      'Only exact sitemap URLs with 50+ impressions and either position 4–20 or CTR below 2%.',
      'Sorted by impressions. Link counts are from the current build.', '',
      '| Path | Referrers | Clicks | Impressions | CTR | Avg. position |',
      '| --- | ---: | ---: | ---: | ---: | ---: |')
    const opportunities = []
    for (const [path, refs] of Object.entries(referrers)) {
      const row = rows.get('https://painmedicine.com' + path)
      if (row && row.impressions >= 50 && (row.ctr < 0.02 || (row.position >= 4 && row.position <= 20))) {
        opportunities.push({ path, count: refs.length, row })
      }
    }
    for (const { path, count, row } of opportunities.sort((a, b) => b.row.impressions - a.row.impressions)) {
      lines.push(`| ${path} | ${count} | ${metrics(row)} |`)
    }
    if (!opportunities.length) lines.push('', pages.length ? 'No qualifying pages.' : 'Page data unavailable.')
    const queries = await run({ dimensions: ['query'], rowLimit: 25000 })
    const near = queries.filter(row => row.position >= 4 && row.position <= 20)
    lines.push('', queries.length
      ? `${near.length} of ${queries.length} returned query rows averaged positions 4–20. Google omits some queries.`
      : 'Query data unavailable.')
  }
  return lines.join('\n') + '\n'
}
