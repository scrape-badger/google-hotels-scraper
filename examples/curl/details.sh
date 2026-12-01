#!/usr/bin/env bash
# Get hotel details with the ScrapeBadger Google Hotels Scraper API.
# Takes a `property_token` from a search result (here the Crowne Plaza Paris -
# République from the search above) and the same dates.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/details.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/hotel-details

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/hotels/details" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'property_token=ChgI5sC219yo3969ARoLL2cvMXY4aF9yYmoQAQ' \
  --data-urlencode "check_in=$(date -u -d '+30 days' +%F 2>/dev/null || date -u -v+30d +%F)" \
  --data-urlencode "check_out=$(date -u -d '+33 days' +%F 2>/dev/null || date -u -v+33d +%F)"
