/* Quick bootstrap script to create the database and tables from db/schema.sql */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function main() {
  const host = process.env.DB_HOST || 'localhost';
  const port = Number(process.env.DB_PORT) || 3306;
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || 'primus';

  const schemaPath = path.join(__dirname, '..', 'db', 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  });

  console.log(`Conectado em ${host}:${port} como ${user}. Criando banco ${database} se não existir...`);
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
  );
  await connection.query(`USE \`${database}\`;`);
  await connection.query(sql);
  await connection.end();

  console.log('Banco e tabelas garantidos. Pronto para rodar o servidor.');
}

main().catch((err) => {
  console.error('Erro ao inicializar banco:', err.message);
  process.exit(1);
});
