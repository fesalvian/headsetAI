import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { exec } from "child_process";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

// helper pra rodar ffmpeg
function runFFmpeg(inputPath: string, outputPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const cmd = `ffmpeg -y -i "${inputPath}" -ac 1 -ar 44100 "${outputPath}"`;
    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        console.error("FFmpeg error:", error, stderr);
        reject(error);
      } else {
        resolve();
      }
    });
  });
}

// converte base64 (de qualquer formato) -> mp3 temporário -> envia pro Whisper
async function transcribeBase64Audio(audioBase64: string): Promise<string> {
  const base64Clean = audioBase64.replace(/^data:audio\/[a-zA-Z0-9.+-]+;base64,/, "");

  const buffer = Buffer.from(base64Clean, "base64");

  const tmpDir = path.join(__dirname, "..", "..", "tmp");
  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true });
  }

  const inputPath = path.join(tmpDir, `in-${Date.now()}.bin`);
  const outputPath = path.join(tmpDir, `out-${Date.now()}.mp3`);

  fs.writeFileSync(inputPath, buffer);

  await runFFmpeg(inputPath, outputPath);

  const readStream = fs.createReadStream(outputPath);

  const transcription = await client.audio.transcriptions.create({
    file: readStream as any,
    model: "whisper-1",
    language: "pt",
  });

  // limpar arquivos temporários (best effort)
  try {
    fs.unlinkSync(inputPath);
    fs.unlinkSync(outputPath);
  } catch (e) {
    console.warn("Não foi possível apagar arquivos temporários:", e);
  }

  return transcription.text ?? "";
}

// ---------- VOZ APENAS ----------

export async function processVoiceOnly(audioBase64: string): Promise<{ text: string }> {
  try {
    const userText = await transcribeBase64Audio(audioBase64);

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Você é o assistente de um headset inteligente chamado Headset IA.",
        },
        {
          role: "user",
          content: userText,
        },
      ],
    });

    const answer = completion.choices[0].message.content || "Não consegui gerar resposta.";

    return { text: answer };
  } catch (err) {
    console.error("Erro em processVoiceOnly:", err);
    throw err;
  }
}

// ---------- VOZ + IMAGEM ----------

export async function processVoiceWithImage(
  audioBase64: string,
  imageBase64: string
): Promise<{ text: string }> {
  try {
    const userText = await transcribeBase64Audio(audioBase64);

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Você é o assistente de um headset inteligente. Use a imagem como contexto.",
        },
        {
          role: "user",
          content: [
            { type: "text", text: userText },
            {
              type: "image_url",
              image_url: { url: imageBase64 },
            },
          ],
        },
      ],
    });

    const answer = completion.choices[0].message.content || "Não consegui gerar resposta.";

    return { text: answer };
  } catch (err) {
    console.error("Erro em processVoiceWithImage:", err);
    throw err;
  }
}
