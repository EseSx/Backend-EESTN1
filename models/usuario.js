// models/usuario.js
import { DataTypes } from "sequelize";

export default function UsuarioModel(sequelize) {
  return sequelize.define("Usuario", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    contraseña: { type: DataTypes.STRING, allowNull: false },
  });
}
