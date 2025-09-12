import "reflect-metadata";
import { createConnection } from "typeorm";
import { Address } from "../entities/Address";

export const connectDatabase = async () => {
  try {
    await createConnection({
      type: "sqlite",
      database: "database.sqlite",
      synchronize: true, // Isso criará as tabelas automaticamente
      logging: false,
      entities: [Address]
    });
    console.log("Conectado ao banco de dados SQLite!");
  } catch (error) {
    console.error("Erro ao conectar ao banco de dados:", error);
    process.exit(1);
  }
};