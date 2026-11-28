
CREATE TABLE retiro (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    direccion VARCHAR(200) NOT NULL,

    tipo_material VARCHAR(100) NOT NULL,

    peso DECIMAL(10,2) NOT NULL,

    correo VARCHAR(150) NOT NULL,

    estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',

    fecha_creacion DATETIME(6) NOT NULL

);
