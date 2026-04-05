const { Client } = require('pg');

const connectionString = 'postgresql://db_js_user:mobjFeNS5LvmYYG8AZFDWLi9rTGhtBdy@dpg-d79f2f7pm1nc73cpedpg-a.oregon-postgres.render.com/db_js';

const client = new Client({
  connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function verifyConnection() {
  try {
    await client.connect();
    console.log('✅ Conexión a PostgreSQL exitosa');
  } catch (error) {
    console.error('❌', error.message);
  } finally {
    await client.end();
  }
}

verifyConnection();
