import express from "express";
import jwt from "jsonwebtoken";
import cors from "cors";
import { Sequelize } from "sequelize";
import usuariosRouter from "./routes/usuarios.js";
import noticiasRouter from "./routes/noticias.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = process.env.SECRET_KEY || "QWRtaW5fdGVjbmljYV9hY2Nlc3Nv";

// Conexión a Cloud SQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql", // o postgres si usás PostgreSQL
    logging: false,
  }
);

sequelize
  .authenticate()
  .then(() => console.log("Conectado a Cloud SQL"))
  .catch((err) => console.error("Error al conectar:", err));

// Rutas
app.use("/api/usuarios", usuariosRouter(sequelize, SECRET_KEY));
app.use("/api/noticias", noticiasRouter(sequelize, SECRET_KEY));

// Servidor
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
