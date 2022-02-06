import express from "express";
import * as fs from 'fs';
import cors from "cors";
import path from "path";

import AddToDataBase from "./db/AddToDataBase.js"

const app = express()

app.use(cors({
    origin: '*'
}))

app.use(express.json())
app.use("/indexdbtest", express.static("../test"))

app.post("/registerUser", (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);
    // AddToDataBase({ user: { email, password } }, (err, data) => {
    //     if (err) return console.log(err)
        res.status(200).json({ success: true })
    // })
})

app.post("/loginUser", (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);
    // AddToDataBase({ user: { email, password } }, (err, data) => {
    //     if (err) return console.log(err)
        res.status(200).json({ success: true })
    // })
})

// app.get("/indexdbtest", (req, res) => {
//     res.sendFile("/test/index.html", (err) => {
//         if(err) console.error(err)
//     })
// })

const server = app.listen(5000, () => console.log('Server is running on port 5000'))

process.on('unhandledRejection', (err) => {
    console.log(`Logged Error: ${err.message}`);
    server.close(() => process.exit(1))
})