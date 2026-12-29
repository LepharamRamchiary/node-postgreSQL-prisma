import express from "express";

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