import { Router } from "express";

import { login, register, getAccessToken, resetPassword, getUser, validateUser, logout } from "../controllers/controller.js";
import { auth } from "../middleware/auth.js";

// Initialise Router

const router = Router()

router.post('/registerUser', register)
router.post('/loginUser', login)
router.get('/logout', logout)
router.get('/refresh_token', getAccessToken)
router.post('/reset', auth, resetPassword)
router.get('/getUser', auth, getUser)
router.get('/status', validateUser)

export default router;