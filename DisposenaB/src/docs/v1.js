import perfilSchema from './schemas/perfil/perfil.schema.js';
import piezaSchema from './schemas/pieza/pieza.schema.js';
import rolSchema from './schemas/roles/rol.schema.js';
import salasSchema from './schemas/salas/salas.schema.js';
import usuarioSchema from './schemas/usuarios/usuario.schema.js';

import perfilPaths from './paths/perfil/perfil.path.js';
import piezaPaths from './paths/pieza/pieza.path.js';
import salasPaths from './paths/salas/salas.path.js';
import usuariosPaths from './paths/usuarios/usuarios.path.js';
import rolesPaths from './paths/roles/roles.path.js';

export default {
    openapi: '3.0.0',
    info: {
        title: process.env.APP_NAME || 'API dispoSENA - V1',
        version: '1.0.0',
        description: 'Documentación de la versión 1',
    },
    servers: [
        {
            url: process.env.APP_URL || 'http://localhost:5000/api/v1',
            description: 'Servidor local'
        }
    ],
    paths: {
        ...perfilPaths,
        ...piezaPaths,
        ...salasPaths,
        ...usuariosPaths,
        ...rolesPaths
    },
    components: {
        schemas: {
            Perfil: perfilSchema,
            Pieza: piezaSchema,
            Rol: rolSchema,
            Sala: salasSchema,
            Usuario: usuarioSchema
        }
    }
}