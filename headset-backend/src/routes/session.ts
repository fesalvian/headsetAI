// src/routes/session.ts
import express from "express";
import { processVoiceOnly, processVoiceWithImage } from "../services/openaiService";

const router = express.Router();

router.post("/voice-only", async (req, res) => {
  try {
    const { audio } = req.body;
    if (!audio) return res.status(400).json({ error: "audio é obrigatório" });

    const result = await processVoiceOnly(audio);
    res.json(result); // { text: "..." }
  } catch (err) {
    console.error("Erro na rota /voice-only:", err);
    res.status(500).json({ error: "Erro ao processar áudio" });
  }
});

router.post("/voice-with-image", async (req, res) => {
  try {
    const { audio, image } = req.body;
    if (!audio || !image) {
      return res.status(400).json({ error: "audio e imagem são obrigatórios" });
    }

    const result = await processVoiceWithImage(audio, image);
    res.json(result);
  } catch (err) {
    console.error("Erro na rota /voice-with-image:", err);
    res.status(500).json({ error: "Erro ao processar áudio+imagem" });
  }
});

export default router;
