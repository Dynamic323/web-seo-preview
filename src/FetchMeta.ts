import axios from "axios";
import * as cheerio from "cheerio";
import type { SEOData } from "./types.ts";
export const fetchMetadata = async (url: string): Promise<SEOData> => {
  try {
    const { data } = await axios.get(url);

    console.log(data);

    const $ = cheerio.load(data);

    console.log($);

    const title = $("title").text();
    const description = $('meta[name="description"]').attr("content") || "";
    const keywords = $('meta[name="keywords"]').attr("content") || "";
    const keywordArray = keywords.split(",").map((k) => k.trim());
    const headings: string[] = [];

    $("h1, h2, h3").each((_, el) => {
      headings.push($(el).text().trim());
    });

    const text = $("body").text();
    const words = text
      .toLowerCase()
      .replace(/[^a-zA-Z ]/g, "")
      .split(/\s+/);

    const freq: Record<string, number> = {};

    for (const word of words) {
      if (word.length < 4) continue;

      freq[word] = (freq[word] || 0) + 1;
    }

    const topWords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
    return {
      title,
      description,
      keywords: keywordArray,
      headings,
      topWords,
      url,
    };
  } catch (error) {
    console.log(error);
    return {
      title: "not found",
      description: "not found",
      keywords: [],
      headings: [],
      topWords: [],
      url: "not found",
    };
  }
};
