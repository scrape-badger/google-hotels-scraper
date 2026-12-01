"""Get hotel details with the ScrapeBadger Google Hotels Scraper API.

Takes a `property_token` from a search result (here the Crowne Plaza Paris - République
from the search above) and the same dates.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/details.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/hotel-details
"""

import json
import os
from datetime import date, timedelta

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/hotels/details",
    headers={"X-API-Key": API_KEY},
    params={
        "property_token": "ChgI5sC219yo3969ARoLL2cvMXY4aF9yYmoQAQ",
        "check_in": (date.today() + timedelta(days=30)).isoformat(),
        "check_out": (date.today() + timedelta(days=33)).isoformat(),
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
