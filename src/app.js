import express from "express";
import pool from "./db/index.js";

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Node.js server is running!",
  });
});

export default app;