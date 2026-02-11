export default {
    "/perfil": {
        get: {
            summary: "Obtener perfil del usuario autenticado",
            tags: ["Perfil"],
            responses: { 200: { description: "Perfil del usuario" } }
        },
        put: {
            summary: "Actualizar perfil del usuario autenticado",
            tags: ["Perfil"],
            requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Perfil" } } } },
            responses: { 200: { description: "Perfil actualizado" } }
        },
        delete: {
            summary: "Eliminar perfil del usuario autenticado",
            tags: ["Perfil"],
            responses: { 204: { description: "Perfil eliminado" } }
        }
    }
};