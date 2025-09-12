import express from "express";
import { connectDatabase } from "./config/database";
import addressRoutes from "./routes/address.route";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectDatabase().then(() => {
  app.use("/addresses", addressRoutes);

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});