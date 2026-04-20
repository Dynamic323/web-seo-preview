import express, { type Request, type Response } from "express";
import { fetchMetadata } from "./FetchMeta.ts";
const app = express();

const PORT = 3000;

app.use(express.json());

app.post("/preview", async (req, res) => {
  const body = req.body;

  if (!body || !body.link) {
    return res.status(400).json({
      msg: "No url provided",
    });
  }

  const { link } = body;
  const { title, description, url, keywords, headings, topWords } =
    await fetchMetadata(link);

  res.json({
    title,
    description,
    url,
    keywords,
    headings,
    topWords,
  });
});

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Hola amigoes",
  });
});

app.listen(PORT, () => {
  console.log(`app runing on port ${PORT}`);
});
