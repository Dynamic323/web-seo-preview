# Mini SEO Analyzer

A simple Node.js + TypeScript tool that extracts SEO data from any website.

---

## What it does

- Gets page title
- Gets meta description
- Gets keywords (if available)
- Extracts headings (h1, h2, h3)
- Finds top words from page content

---

## Tech Stack

- Node.js
- TypeScript
- Axios
- Cheerio

---

## Usage

```ts
import { fetchMetadata } from "./fetchMetadata";

const data = await fetchMetadata("https://example.com");

console.log(data);    


````

## Output
```json
{
  "title": "Example",
  "description": "Example site",
  "keywords": ["seo", "web"],
  "headings": ["Hello", "About"],
  "topWords": ["example", "site"],
  "url": "https://example.com"
}