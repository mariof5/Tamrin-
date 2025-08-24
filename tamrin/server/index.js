const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// --- OpenAI chatbot setup ---
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // add this in your .env
});

// --- Test route ---
app.get("/", (req, res) => {
  res.status(200).json({ message: "Chatbot server is running ✅" });
});

// --- Chatbot route ---
app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "messages must be an array" });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", // cost-efficient
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content:
            "You are Tamrin’s helpful assistant. Answer clearly, friendly, and bilingual when needed (Amharic + English).",
        },
        ...messages,
      ],
    });

    const reply = response.choices?.[0]?.message?.content ?? "…";
    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({ error: "chat_failed" });
  }
});

// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Chatbot server is running on port ${PORT}`);
});
