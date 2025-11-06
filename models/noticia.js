// models/noticia.js
import { DataTypes } from "sequelize";
import UsuarioModel from "./usuario.js";

export default function NoticiaModel(sequelize) {
  const Usuario = UsuarioModel(sequelize);

  return sequelize.define("Noticia", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    titulo: { type: DataTypes.STRING, allowNull: false },
    texto: { type: DataTypes.TEXT, allowNull: false },
    fechaDePublicacion: { type: DataTypes.DATE, allowNull: false },
    fechaDeEliminacion: { type: DataTypes.DATE, allowNull: true },
    imagen: { type: DataTypes.STRING, allowNull: true }, // URL de DigitalOcean Spaces
    usuarioId: {
      type: DataTypes.INTEGER,
      references: { model: Usuario, key: "id" },
      allowNull: false,
    },
    duracion: { type: DataTypes.INTEGER, allowNull: true },
  });
}
