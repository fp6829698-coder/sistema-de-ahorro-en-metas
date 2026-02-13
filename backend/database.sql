-- Base de datos para Sistema de Ahorros
-- SQL Server

-- Crear la base de datos si no existe
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'sistema_ahorros')
BEGIN
    CREATE DATABASE sistema_ahorros;
END
GO

USE sistema_ahorros;
GO

-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) UNIQUE NOT NULL,
    password NVARCHAR(255) NOT NULL,
    fecha_creacion DATETIME DEFAULT GETDATE(),
    fecha_actualizacion DATETIME NULL
);
GO

-- Tabla de metas de ahorro
CREATE TABLE metas_ahorro (
    id INT IDENTITY(1,1) PRIMARY KEY,
    usuario_id INT NOT NULL,
    nombre NVARCHAR(100) NOT NULL,
    descripcion NVARCHAR(500) NULL,
    monto_objetivo DECIMAL(18,2) NOT NULL,
    monto_actual DECIMAL(18,2) DEFAULT 0,
    fecha_objetivo DATE NOT NULL,
    fecha_creacion DATETIME DEFAULT GETDATE(),
    fecha_actualizacion DATETIME NULL,
    estado NVARCHAR(20) DEFAULT 'activa', -- activa, completada, cancelada
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
GO

-- Tabla de transacciones de ahorro
CREATE TABLE transacciones_ahorro (
    id INT IDENTITY(1,1) PRIMARY KEY,
    meta_id INT NOT NULL,
    usuario_id INT NOT NULL,
    monto DECIMAL(18,2) NOT NULL,
    tipo NVARCHAR(20) NOT NULL, -- deposito, retiro
    descripcion NVARCHAR(200) NULL,
    fecha_transaccion DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (meta_id) REFERENCES metas_ahorro(id) ON DELETE CASCADE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
GO

-- Crear índices para mejorar el rendimiento
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_metas_usuario ON metas_ahorro(usuario_id);
CREATE INDEX idx_transacciones_meta ON transacciones_ahorro(meta_id);
CREATE INDEX idx_transacciones_usuario ON transacciones_ahorro(usuario_id);
GO

-- Insertar datos de ejemplo (opcional)
-- INSERT INTO usuarios (nombre, email, password) VALUES 
-- ('Usuario Ejemplo', 'ejemplo@test.com', 'hashed_password_here');
-- GO

-- INSERT INTO metas_ahorro (usuario_id, nombre, descripcion, monto_objetivo, fecha_objetivo) VALUES 
-- (1, 'Vacación', 'Ahorro para vacaciones de verano', 5000.00, '2024-12-31');
-- GO
