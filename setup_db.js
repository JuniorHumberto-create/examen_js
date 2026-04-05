const { Client } = require('pg');

const connectionString = 'postgresql://db_js_user:mobjFeNS5LvmYYG8AZFDWLi9rTGhtBdy@dpg-d79f2f7pm1nc73cpedpg-a.oregon-postgres.render.com/db_js';

const client = new Client({
  connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function setupDatabase() {
  try {
    await client.connect();
    console.log('✅ Conexión a PostgreSQL exitosa para la configuración');

    // 1. Crear la tabla 'productos'
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS productos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        descripcion TEXT,
        precio DECIMAL(10, 2) NOT NULL,
        imagen VARCHAR(500)
      );
    `;
    await client.query(createTableQuery);
    console.log('Tabla "productos" lista.');

    // Limpiar tabla para evitar duplicados en la prueba
    await client.query('TRUNCATE TABLE productos RESTART IDENTITY;');

    // 2. Insertar 5 productos de prueba
    const insertProductsQuery = `
      INSERT INTO productos (nombre, descripcion, precio, imagen) VALUES
      ('Camiseta Básica de Algodón', 'Camiseta de manga corta, 100% algodón, modelo unisex.', 14.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'),
      ('Pantalón Vaquero Clásico', 'Pantalón jean de corte recto, color azul oscuro.', 34.50, 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a'),
      ('Chaqueta de Invierno', 'Chaqueta impermeable con forro polar interior.', 59.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5'),
      ('Zapatillas Deportivas', 'Zapatillas para correr con suela amortiguada.', 49.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
      ('Gorra Urbana', 'Gorra ajustable con visera curva, logo bordado frontal.', 12.00, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b')
    `;
    await client.query(insertProductsQuery);
    console.log('Se insertaron 5 productos de prueba correctamente.');

  } catch (error) {
    console.error('❌ Error configurando la base de datos:', error.message);
  } finally {
    await client.end();
  }
}

setupDatabase();
