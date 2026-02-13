const sql = require('mssql');

const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'sistema_ahorros',
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || '',
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true,
    enableArithAbort: true,
    requestTimeout: 30000
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let pool;

const getConnection = async () => {
  try {
    if (!pool) {
      pool = await sql.connect(config);
      console.log('Conectado a SQL Server');
    }
    return pool;
  } catch (error) {
    console.error('Error al conectar a SQL Server:', error);
    throw error;
  }
};

const executeQuery = async (query, params = []) => {
  try {
    const pool = await getConnection();
    const request = pool.request();
    
    // Agregar parámetros si existen
    params.forEach((param, index) => {
      request.input(`param${index}`, param.value, param.type);
    });
    
    const result = await request.query(query);
    return result.recordset;
  } catch (error) {
    console.error('Error al ejecutar consulta:', error);
    throw error;
  }
};

module.exports = {
  getConnection,
  executeQuery,
  sql
};
