export default {
    type: "object",
    properties: {
        // Columna 1
        idPieza: { 
            type: "integer", 
            format: "int32",
            example: 1,
            description: "Identificador único de la pieza (Clave Primaria, AUTO_INCREMENT)" 
        },
        // Columna 2
        tipo: { 
            type: "string", 
            maxLength: 11, // Se ajusta al int(11) que se ve en la imagen
            example: "Tornillo", 
            description: "Tipo de la pieza" 
        },
        // Columna 3
        descripcion: { 
            type: "string", 
            maxLength: 200, 
            example: "Tornillo de acero inoxidable M8", 
            description: "Descripción detallada de la pieza" 
        },
        // Columna 4
        marca: { 
            type: "string", 
            maxLength: 20, 
            example: "Bosh", 
            description: "Marca de la pieza" 
        },
        // Columna 5
        model: { 
            type: "string", 
            maxLength: 50, 
            example: "TX-4000", 
            description: "Modelo o referencia de la pieza" 
        },
        // Columna 6
        serial: { 
            type: "string", 
            maxLength: 50, 
            example: "SN-123456789", 
            description: "Número serial único de la pieza" 
        },
        // Columna 7
        estado: { 
            type: "string", 
            maxLength: 50, 
            example: "Activo", 
            default: "Activo",
            description: "Estado actual de la pieza (e.g., Activo, Deshabilitado)" 
        },
        // Columna 8
        qrPieza: { 
            type: "string", 
            format: "binary", 
            description: "Datos binarios para la imagen o archivo QR de la pieza (LONGBLOB)",
            nullable: true
        },
        // Columna 9         
        color: { 
            type: "string", 
            maxLength: 50, 
            example: "Rojo", 
            description: "Color de la pieza",
            nullable: true 
        }
    },
    // Propiedades requeridas (las que tienen Nulo = No en la base de datos)
    required: ["idPieza", "tipo", "descripcion", "marca", "model", "serial", "estado"]
};