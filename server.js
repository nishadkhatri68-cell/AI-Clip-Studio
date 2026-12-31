import "dotenv/config";
import express from "express";
import * as falProxy from "@fal-ai/server-proxy/express";
import rateLimit from "express-rate-limit";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.set("trust proxy", 1);
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skip: (req) => req.method !== "POST"
}));

app.use((req, res, next) => {
  const pass = process.env.APP_PASSWORD;
  const data = (req.headers.authorization || "").split(" ")[1] || "";
  const given = Buffer.from(data, "base64").toString();
  if (pass && given === `admin:${pass}`) return next();
  res.set("WWW-Authenticate", "Basic").status(401).send("Login required");
});

// fal.ai proxy: reads FAL_KEY on the server and forwards fal client requests.
// The official middleware validates and forwards the x-fal-target-url header.
app.all(falProxy.route, falProxy.handler);

app.use(express.static("public"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, falKeyConfigured: Boolean(process.env.FAL_KEY) });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`AI Clip Studio running at http://localhost:${port}`));
