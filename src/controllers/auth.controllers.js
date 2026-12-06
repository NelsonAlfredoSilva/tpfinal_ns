/**
 * auth.controllers.js
 * 
 */

import { generarToken } from "../utils/token-generator.js";

const default_user = {
    id: 1,
    email: "admin@gmail.com",
    password: "123456"
}

export const login = async (req,res) => {
    const {email, password} = req.body
    // Validacion de datos del Usuario
    const user = {id:1, email}
    if (email === default_user.email && password === default_user.password) {
        const token = generarToken(user)
       res.json({token})}
    else {
        res.send.status(401)
    }
}