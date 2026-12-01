#!/usr/bin/env bash
# Search hotels with the ScrapeBadger Google Hotels Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/search-hotels

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/hotels/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=hotels in Paris' \
  --data-urlencode "check_in=$(date -u -d '+30 days' +%F 2>/dev/null || date -u -v+30d +%F)" \
  --data-urlencode "check_out=$(date -u -d '+33 days' +%F 2>/dev/null || date -u -v+33d +%F)" \
  --data-urlencode 'adults=2' \
  --data-urlencode 'currency=EUR'
