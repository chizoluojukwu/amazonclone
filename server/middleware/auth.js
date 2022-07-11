import "dotenv/config"
import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    try {
        // TODO: Add bearer the header and Check for bearer
        const token = req.cookies["access_token"];
        console.log("Header token: ", token)
        if(!token) return res.status(400).json({msg: "Invalid Authentication"})
        
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decode) => {
            if(err) {
                throw err;
            }
            return decode;
        })
        console.log(`Decoded data: ${JSON.stringify(decoded)}`);
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === "TokenExpiredError" || "JsonWebTokenError") {
            return res.status(401).json({ error: "TokenError", msg: "*Add some message here later*" })
        } else {
            return `Error is from middleware\\auth.js`;
        }
    }
};