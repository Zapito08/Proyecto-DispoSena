export default {
    type: "object",
    properties: {
        id: { type: "integer", example: 1 },
        nombre: { type: "string", example: "Juan" },
        apellido: { type: "string", example: "Pérez" },
        correo: { type: "string", example: "juan.perez@email.com" },
        documento: { type: "string", example: "123456789" },
        rolId: { type: "integer", example: 2 }
    }
};