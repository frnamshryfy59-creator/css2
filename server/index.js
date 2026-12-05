const express = require("express");
const { initDatabase } = require("./database");

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header(
    "Access-Control-Allow-Origin",
    "https://frnamshryfy59-creator.github.io"
  );

  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
const PORT = 3000;

app.get("/api", (req, res) => {
  res.json({
    message: "Hello from Express!",
    status: "success"
  });
});
app.post("/api/notes", (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({
      error: "Note content is required"
    });
  }

  const db = require("./database").getDatabase();

  db.run(
    "INSERT INTO notes (content) VALUES (?)",
    [content]
  );

  require("./database").saveDatabase();

  res.status(201).json({
    message: "Note saved successfully"
  });
});
async function startServer() {
  try {
    await initDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
app.get("/api/notes", (req, res) => {
  const db = require("./database").getDatabase();

  const result = db.exec(
    "SELECT * FROM notes ORDER BY id DESC"
  );

  const notes = result.length
    ? result[0].values.map(
        ([id, content, created_at]) => ({
          id,
          content,
          created_at
        })
      )
    : [];

  res.json(notes);
});
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();
