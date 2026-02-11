import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import { EstadoEnum } from '../enums/estado.enum.js';
import Rol from './rol.model.js';

const Usuario = sequelize.define(
    'Usuario',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        documento: {
            type: DataTypes.INTEGER,
            allowNull: true,
            unique: true
        }
        ,
        // telefono: {
        //     type: DataTypes.STRING(20),
        //     allowNull: true
        // }
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        apellido: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        correo: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true
        },
        contrasena: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        rol_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'roles',
                key: 'id'
            }
        },
        estado: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: EstadoEnum.ACTIVO
        },
        reset_token: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        reset_token_expiration: {
            type: DataTypes.DATE,
            allowNull: true
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: 'usuarios',
        timestamps: false,
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci'
    }
);

// Relación con Rol
Usuario.belongsTo(Rol, {
    foreignKey: 'rol_id',
    as: 'rol'
});

export default Usuario;
