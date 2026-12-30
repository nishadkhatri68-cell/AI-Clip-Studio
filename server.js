import "dotenv/config";
import express from "express";
import * as falProxy from "@fal-ai/server-proxy/express";

const app = express();
app.use(express.json({ limit: "1mb" }));

// fal.ai proxy: reads FAL_KEY on the server and forwards fal client requests.
// The official middleware validates and forwards the x-fal-target-url header.
app.all(falProxy.route, falProxy.handler);

app.use(express.static("public"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, falKeyConfigured: Boolean(process.env.FAL_KEY) });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`AI Clip Studio running at http://localhost:${port}`));
