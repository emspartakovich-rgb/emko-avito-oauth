import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("EmKo Avito OAuth service is running.");
});

app.get("/oauth/avito/callback", (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return res.status(400).send("Avito authorization failed.");
  }

  if (!code || !state) {
    return res.status(400).send("Missing authorization parameters.");
  }

  res.send("Avito authorization callback received. Setup is not complete yet.");
});

app.listen(PORT, () => {
  console.log(`EmKo OAuth service listening on port ${PORT}`);
});
