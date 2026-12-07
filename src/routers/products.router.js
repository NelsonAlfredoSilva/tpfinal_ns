/**
 * Capa de control para las rutas de la API
 */

import express from "express"
const router = express.Router()
import { getAllProducts, getProductById, createProduct, deleteProduct } from "../controllers/products.controllers.js"
import { authentication } from "../middlewares/authentication.js"
router.get('/products', getAllProducts)
router.get('/products/:id',getProductById)
router.post('/products/create', authentication, createProduct)
router.post('/products/:id',authentication, deleteProduct)

/* router.get('/products', async (req,res) => {
    res.status(200).send("Envio todos los productos")    
})

router.get('/products/:id', async (req,res) => {
    res.status(200).json({
        messagge: `Se consulta por el producto ID ${req.params.id}`
    })
})

router.post('/products', async (req,res) => {
    res.status(200).json({message: "Producto dado de alta"})
})
 */
export default router