// routes/noticias.js
import express from "express";
import NoticiaModel from "../models/noticia.js";
import UsuarioModel from "../models/usuario.js";
import jwt from "jsonwebtoken";

export default function noticiasRouter(sequelize, SECRET_KEY) {
  const router = express.Router();
  const Usuario = UsuarioModel(sequelize);
  const Noticia = NoticiaModel(sequelize);

  Noticia.belongsTo(Usuario, { foreignKey: "usuarioId" });

  function verificarToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No autorizado" });
    jwt.verify(token, SECRET_KEY, (err, user) => {
      if (err)
        return res.status(403).json({ error: "Token inválido o expirado" });
      req.user = user;
      next();
    });
  }

  // Obtener noticias
  router.get("/", async (req, res) => {
    const noticias = await Noticia.findAll({ include: Usuario });
    res.json(noticias);
  });

  // Crear noticia
  router.post("/", verificarToken, async (req, res) => {
    try {
      const { titulo, texto, duracion, imagenUrl } = req.body;
      // imagenUrl viene desde DigitalOcean Spaces

      const noticia = await Noticia.create({
        titulo,
        texto,
        duracion,
        fechaDePublicacion: new Date(),
        usuarioId: req.user.id, // usar el usuario autenticado
        imagen: imagenUrl || null,
      });

      res.json(noticia);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear noticia" });
    }
  });

  // Eliminar noticia
  router.delete("/:id", verificarToken, async (req, res) => {
    const { id } = req.params;
    await Noticia.destroy({ where: { id } });
    res.json({ mensaje: "Noticia eliminada" });
  });

  return router;
}
