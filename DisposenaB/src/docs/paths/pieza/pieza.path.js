export default {
    "/pieza/list": {
        get: {
            summary: "Obtener todas las piezas (paginado y filtrado)",
            tags: ["Pieza"],
            responses: { 200: { description: "Lista de piezas" } }
        },
        // POST para crear una nueva pieza
        post: { 
            summary: "Crear una nueva pieza",
            tags: ["Pieza"],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            $ref: "#/components/schemas/PiezaCreacion" // Referencia al esquema de la pieza para crear
                        }
                    }
                }
            },
            responses: { 
                201: { description: "Pieza creada exitosamente" },
                400: { description: "Datos de entrada inválidos" }
            }
        }
    },
    "/pieza/actualizar/{id}": { // Se añade esta ruta para la actualización por ID
        put: {
            summary: "Actualizar una pieza existente por ID",
            tags: ["Pieza"],
            parameters: [
                {
                    in: "path",
                    name: "id",
                    required: true,
                    schema: {
                        type: "integer"
                    },
                    description: "ID de la pieza a actualizar"
                }
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            $ref: "#/components/schemas/PiezaActualizacion" // Referencia al esquema de la pieza para actualizar
                        }
                    }
                }
            },
            responses: { 
                200: { description: "Pieza actualizada exitosamente" },
                404: { description: "Pieza no encontrada" }
            }
        }
    },
    "/pieza/:id": {
        get: {
            summary: "Obtener lista simple de piezas",
            tags: ["Pieza"],
            responses: { 200: { description: "Lista simple de piezas" } }
        }
    }
};