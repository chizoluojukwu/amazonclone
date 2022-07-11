import mariadb from "mariadb"


const pool = mariadb.createPool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    connectionLimit: process.env.DB_LIMIT,
    database: process.env.DB_NAME
});

export default pool;