export default {
    "/usuarios": {
        get: {
            summary: "Obtener todos los usuarios (paginado y filtrado)",
            tags: ["Usuarios"],
            responses: { 200: { description: "Lista de usuarios" } }
        }
    },
    "/usuarios/list": {
        get: {
            summary: "Obtener lista simple de usuarios",
            tags: ["Usuarios"],
            responses: { 200: { description: "Lista simple de usuarios" } }
        }
    }
};