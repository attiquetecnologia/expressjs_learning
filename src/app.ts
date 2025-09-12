import express from "express";
import cors from "cors";

import { connectDatabase } from "./config/database";

import addressRoutes from "./routes/address.route";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

connectDatabase().then(() => {
  app.use("/addresses", addressRoutes);

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});