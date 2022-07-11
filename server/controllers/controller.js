import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"
import * as uuid from "uuid"
import { v4 } from "uuid"
import * as EmailValidator from "email-validator"

import pool from "../model/mariadb.server.js"
import { SearchForUser, SearchForEmail, GetUser } from "../model/ReadFromDatabase.js"
import { AddUserToDatabase, ModifyUserData } from "../model/AddToDataBase.js"
import { sendCookie } from "../sendCookie.js"
import { createCookieRefreshToken, createCookieAccessToken, createAccessToken, createRefreshToken, createIdToken } from "../services/auth.js"

export const register = async(req, res) => {
    try {

        const { email, password } = req.body;
        
        // validate email and password
        if(!email || !password) {
            return res.status(400).json({ msg: 'Fill in all fields' });
        }
        // validate email
        const verifiedEmail = EmailValidator.validate(email)
        console.log(verifiedEmail)
        if(!verifiedEmail) return res.status(400).json({ msg: `Enter a valid email address. Ex: 'email-name@email-address.com' ` })
        // validate email existency?
        const isEmail = await SearchForEmail(email, pool);
        if(isEmail) return res.status(400).json({ msg: 'Email is already in use' });
        // validate password length (maybe)
        if(password.length < 6) return res.status(400).json({ msg: 'Password length should be more than 6' });
        
        const passwordHash = await bcrypt.hash(password, 10)
    
        const user = {
            id: v4(),
            email,
            passwordHash
        }

        const refresh_token = createRefreshToken(user.id);
        const access_token = createAccessToken(user.id);
        const id_token = createIdToken({ email: user.email });

        // add user to database
        // await AddUserToDatabase(user, pool);
    
        console.log(user);
        createCookieRefreshToken(res, refresh_token)
        createCookieAccessToken(res, access_token)        

        res.status(201)
        .json({ user, token: id_token })
    } catch(err) {
        return res.status(500).json({ msg: err.msg })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(email)
        // validate email
        const verifiedEmail = EmailValidator.validate(email)
        if(!verifiedEmail) return res.status(400).json({ msg: 'Enter a valid email address. Ex: "email-name@email-address.com". ' })

        // validate email existence in db
    
        const isEmail = await SearchForEmail(email, pool)
        if(!isEmail) return res.status(400).json({ msg: 'Email does not exist. Try again or Register a new account.' })

        console.log(isEmail);

        const isMatch = await bcrypt.compare(password, isEmail.password)
        if(!isMatch) return res.status(400).json({ msg: 'Password is incorrect' })
        
        // Send a refresh token to the cookie store
        const refresh_token = createRefreshToken({ id: isEmail.id });
        const access_token = createAccessToken({ id: isEmail.id })
        // Could rather just send the id rather than encoding it, just to decode it but it was encoded with an expiry time.
        const id_token = createIdToken({ id: isEmail.id });

        createCookieRefreshToken(res, refresh_token);
        createCookieAccessToken(res, access_token);
        // TODO: Figure out why I made this variable
        // Figured out that I wanted to send the actually id to the client side.
        // const token = jwt.verify(id_token, process.env.ID_TOKEN_SECRET);

        // I could just use the JWT token and maybe setup another middleware that checks for its validity.
        res.status(200).json({ success: 'Successfully logged in', token: id_token });
    } catch(err) {
        if(err) throw err
    }
}

export const logout = (req, res) => {
    const clearAccessTokenCookie = res.clearCookie("access_token")
    const clearRefreshTokenCookie = res.clearCookie("refresh_token")
    
    res.status(200).end();
}

export const getAccessToken = (req, res) => {
    try {
        const rf_token = req.cookies.refresh_token;
        if(!rf_token) return res.status(400).json({ msg: 'Login into your account' });

        jwt.verify(rf_token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
            if(err) return res.status(400).json({ msg: 'Login', err: err })
            
            const access_token = createAccessToken({ id:user.id })
            
            createCookieAccessToken(res, access_token);
        })
        
    } catch(err) {
        if(err) throw err;
    }
}

export const resetPassword = async (req, res) => {
    const { email, password } = req.body;
    const newPasswordHash = await bcrypt.hash(password, 10)
    
    const user = await SearchForEmail(email , pool)
    console.log(user)
    await ModifyUserData({ name: 'password', data: newPasswordHash, id: String(user.id)}, pool)

    console.log('Change user password')
    res.status(200).json({ msg: 'Password has been changed' })
}

// TODO: set some header info else this route will be blocked on request due to auth middleware
export const getUser = async (req, res) => {
    // TODO: use the code below

    // Get the user id from the request object
    let userID = req.user.id;

    // Search for the user in the database with the id
    const userInfo = await GetUser(userID, pool)
    // console.log(`User id: ${JSON.stringify(userID)}`)

    // Send the info back the client
    return res.status(200).json({ msg: (userInfo) })
}
// TODO: handle jwt error for JsonWebTokenError by rotating refresh token 
export const validateUser = (req, res) => {
    const token = req.cookies.refresh_token;

    jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, data) => {
        if(err) {
            if(err.name === "TokenExpiredError" || "JsonWebTokenError") {
                return res.status(401).json({ error: "TokenError", message: "Login into your account" });
            } else {
                return res.status(500).json({ message: "There was an error when processing the information, try again later" });
            }
        }        
        return res.status(200).json({ message: "user is valid" });
    })
}