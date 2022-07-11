import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import router from "./routes/routes.js";
import pool from "./model/mariadb.server.js"

let conn;
try {
    console.log('Connecting to database...\n\n\n\n')
    conn = await pool.getConnection()
    console.log('Connected to database')
} catch (err) {
    throw new Error(err)
} finally {
    if(conn) conn.end();
}

const app = express()


app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}))

// app.use((req, res, next) => {
//     res.header('Access-Control-Allow-Credentials', true)
//     next()
// })

app.use(express.json())
app.use("/indexdbtest", express.static("../test"))

app.use(cookieParser())

app.use(router)

const server = app.listen(5000, () => console.log('Server is running on port 5000'))

process.on('unhandledRejection', (err) => {
    console.log(`Logged Error: ${err.message}`);
    server.close(() => process.exit(1))
})