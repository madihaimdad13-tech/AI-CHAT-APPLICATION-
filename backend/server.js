require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { askAI, streamAI } = require("./ai");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("AI Chat Backend is Running...");
});

const PORT = process.env.PORT || 5000;
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // Input Validation
    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const cleanMessage = message.trim();

    if (cleanMessage.length === 0) {
      return res.status(400).json({
        error: "Message cannot be empty",
      });
    }

    if (cleanMessage.length > 1000) {
      return res.status(400).json({
        error: "Message is too long",
      });
    }

    const reply = await askAI(cleanMessage);

    res.json({
      reply,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});
app.post("/chat-stream", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const cleanMessage = message.trim();

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Transfer-Encoding", "chunked");

    const stream = await streamAI(cleanMessage);

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || "";

      if (content) {
        res.write(content);
        if (res.flushHeaders) {
        res.flushHeaders();
}
      }
    }

    res.end();

  } catch (error) {
    console.log(error);

    res.status(500).end("Streaming Error");
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});