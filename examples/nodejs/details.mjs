// Get hotel details with the ScrapeBadger Google Hotels Scraper API.
//
// Takes a `property_token` from a search result (here the Crowne Plaza Paris -
// République from the search above) and the same dates.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/details.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/hotel-details

const params = new URLSearchParams({
  property_token: 'ChgI5sC219yo3969ARoLL2cvMXY4aF9yYmoQAQ',
  check_in: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
  check_out: new Date(Date.now() + 33 * 864e5).toISOString().slice(0, 10),
});

const response = await fetch(`https://scrapebadger.com/v1/google/hotels/details?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
