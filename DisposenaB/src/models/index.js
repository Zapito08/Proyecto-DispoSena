import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Instancia de Sequelize
const sequelize = new Sequelize(
    process.env.DB_NAME || 'dbdisposena',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false,
        define: {
            timestamps: false
        }
    }
);

// Importar modelos
import Rol from './rol.model.js';
import Usuario from './usuarios.model.js';
import pieza from './pieza.model.js';
import salas from './salas.model.js';
// import Solicitud from './solicitud.model.js'; // Ejemplo si tienes más modelos
// import Equipo from './equipo.model.js';

// Inicializar relaciones
Rol.hasMany(Usuario, { foreignKey: 'rol_id' });
Usuario.belongsTo(Rol, { foreignKey: 'rol_id' });

// Exportar instancia y modelos
const db = {
    sequelize,
    Sequelize,
    Rol,
    Usuario,
    pieza,
    salas,
    // Solicitud,
    // Equipo,
};

export default db;
