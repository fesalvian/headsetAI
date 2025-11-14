// src/routes/speech.ts
import express from "express";
import OpenAI from "openai";

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

router.post("/tts", async (req, res) => {
  try {
    const { text, voice, speed } = req.body;

    if (!text) {
      return res.status(400).json({ error: "text é obrigatório" });
    }

    const chosenVoice = voice || "nova";
    const chosenSpeed = speed || 1.0;

    // 👇 TRUQUE: usamos "as any" para ignorar definição LIMITADA do SDK
    const response = await client.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: chosenVoice,
      input: text,
      response_format: "mp3",

      // 💥 Campo REAL da API
      speed: chosenSpeed,
    } as any); // <--- O SEGREDO

    const arrayBuf = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuf).toString("base64");

    res.json({
      audio: `data:audio/mp3;base64,${base64}`,
    });

  } catch (err) {
    console.error("Erro TTS:", err);
    res.status(500).json({ error: "Falha no TTS" });
  }
});

export default router;
