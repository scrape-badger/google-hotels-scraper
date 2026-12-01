"""Search hotels with the ScrapeBadger Google Hotels Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-hotels/search-hotels
"""

import json
import os
from datetime import date, timedelta

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/hotels/search",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "hotels in Paris",
        "check_in": (date.today() + timedelta(days=30)).isoformat(),
        "check_out": (date.today() + timedelta(days=33)).isoformat(),
        "adults": 2,
        "currency": "EUR",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
