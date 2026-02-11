import { DataTypes } from "sequelize";
// 💡 CORRECCIÓN DE RUTA: Asegurando que apunta a db.js
import sequelize from "../config/database.js"; 

// ===================================
// 🧱 Definición del Modelo Pieza
// ===================================

const Pieza = sequelize.define("pieza", {
  idPieza: {
    type: DataTypes.INTEGER,
    field: "idPieza", // Mapeo explícito
    primaryKey: true,
    autoIncrement: true,
    allowNull: false, 
  },
  tipo: {
    type: DataTypes.STRING(100), 
    allowNull: false, 
  },
  descripcion: {
    type: DataTypes.STRING(200), 
    allowNull: false, 
  },
  marca: {
    type: DataTypes.STRING(20), 
    allowNull: false, 
  },
  model: {
    type: DataTypes.STRING(50), 
    allowNull: false, 
  },
  serial: {
    type: DataTypes.STRING(50), 
    allowNull: false, 
    unique: true, // Asumimos unicidad para un número de serie
  },
  estado: {
    type: DataTypes.STRING(50), 
    allowNull: false, 
    defaultValue: "Activo",
  },
  color: {
    type: DataTypes.STRING(50), 
    allowNull: true, 
  },
}, {
  tableName: "pieza",
  timestamps: false, 
});

// ===================================
// 🔗 Asociaciónes (Si las hubiera)
// ===================================
// Agrega aquí cualquier relación (ej: Pieza.belongsTo(Equipo, ...))

export default Pieza;