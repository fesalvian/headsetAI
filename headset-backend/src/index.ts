//src/index.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sessionRoutes from "./routes/session";
import speechRouter from "./routes/speech";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.use("/session", sessionRoutes);
app.use("/speech", speechRouter);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`🚀 Backend Headset rodando na porta ${port}`);
});
