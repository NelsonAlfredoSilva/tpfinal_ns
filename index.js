import express from 'express'
import cors from "cors"
import bodyParser from 'body-parser'
import productsRouter from './src/routers/products.router.js'
import authRouter from './src/routers/auth.routes.js'


const app = express()
app.use(cors()) // Permitimos todos los origenes

app.use(bodyParser.json()) // middleware global para leer el body las peticiones en formato json plano
app.use("/auth",authRouter) //Ruta de proteccion
app.use('/api', productsRouter) // ruta de productos

app.use((req,res,next) => {
    res.status(404).send({
        message: "Recurso inexistente"
    })
    next()   
})

// Iniciar el servidor
const xport = 3000
app.listen(xport, ()=> console.log(`Servidor iniciado en http://localhost:${xport}`))
