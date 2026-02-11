export default {
    "/salas/obtener": {
        get: {
            summary: "Obtener todas las salas (paginado y filtrado)",
            tags: ["Salas"],
            responses: { 200: { description: "Lista de salas" } }
        }
    },
    "/salas/list": {
        get: {
            summary: "Obtener lista simple de salas",
            tags: ["Salas"],
            responses: { 200: { description: "Lista simple de salas" } }
        }
    }
};