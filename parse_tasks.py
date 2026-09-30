from bs4 import BeautifulSoup
import sys

html = open('/Users/mldgato/.gemini/antigravity/brain/e20d5c1c-2ab2-46d1-bbf6-24082a712eda/page_source.html').read()
soup = BeautifulSoup(html, 'html.parser')

table = soup.find('table')
if table:
    rows = table.find('tbody').find_all('tr')
    for row in rows:
        cols = row.find_all('td')
        if len(cols) >= 3:
            topic = cols[2].get_text(strip=True)
            content_type = cols[3].get_text(strip=True)
            print(f"- {topic} ({content_type})")
else:
    print("No table found")
