export default {
    "/roles": {
        get: {
            summary: "Obtener todos los roles (paginado y filtrado)",
            tags: ["Roles"],
            responses: { 200: { description: "Lista de roles" } }
        }
    },
    "/roles/list": {
        get: {
            summary: "Obtener lista simple de roles",
            tags: ["Roles"],
            responses: { 200: { description: "Lista simple de roles" } }
        }
    }
};