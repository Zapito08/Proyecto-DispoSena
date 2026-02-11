import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import { EstadoEnum } from '../enums/estado.enum.js';

const Salas = sequelize.define("salas", {
  idSala: {
    type: DataTypes.INTEGER,
    field: "idSala",
    primaryKey: true,
    autoIncrement: true,
  },
  nombreala: {
    type: DataTypes.STRING(50),
    field: "nombreala", 
    allowNull: false, 
   
  },
  descripcion: {
    type: DataTypes.STRING(255),
    allowNull: true, 
  },
  estado: {
    type: DataTypes.STRING(30),
    allowNull: false, 
  },
}, {
  tableName: "salas",
	timestamps: false,
});

export default Salas;