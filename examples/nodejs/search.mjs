// Search hotels with the ScrapeBadger Google Hotels Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/search-hotels

const params = new URLSearchParams({
  q: 'hotels in Paris',
  check_in: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
  check_out: new Date(Date.now() + 33 * 864e5).toISOString().slice(0, 10),
  adults: '2',
  currency: 'EUR',
});

const response = await fetch(`https://scrapebadger.com/v1/google/hotels/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
