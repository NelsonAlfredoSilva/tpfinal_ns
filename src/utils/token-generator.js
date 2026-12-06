import jwt from "jsonwebtoken"
import 'dotenv/config'

const secret_key = process.env.JWT_SECRET_KEY

// Funcion para generar el token
export const generarToken = (userData) => {
    const user = {
        id: userData.id,
        email: userData.email
    }
    const expiration = {
        expiresIn: '1h'
    }
    // Retorna tokenID Firmado
    return jwt.sign(user, secret_key, expiration)
}