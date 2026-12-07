/**
 * Capa controladora, destinada a interactuar con los servicios y/o modelos recibiendo las peticiones y enviando 
 * las respuestas
 */

import { serviceGetAllProducts, serviceGetproductById, serviceCreateProduct, serviceDeleteProduct } from "../services/products.service.js";

export const getAllProducts = async (req,res) => {
    // Verifico si se pasa como query params un filtro de (En mi caso) SKU para reemplazar la busqueda por ID
    const xsku = req.query.sku
    try {
        //console.log(xsku)
        const registros = await serviceGetAllProducts(xsku)
        if (registros.length>0) {
            res.status(200).send({
                message: "Productos encontrados",
                data: registros
            })
        } else {
            res.status(200).send({
                message: "Productos no encontrados"
            })
        }
    } catch (error) {
        res.status(500).send({message: "Error interno",
            data: error
        })
    }
}

export const getProductById = async (req,res) => {
    const xid = req.params.id
    if (xid) {
        const resultado = await serviceGetproductById(xid)
        if(resultado) {
            res.status(200).send({
                message: 'Producto Encontrado',
                data: resultado
            })
        } else {
            res.status(404).send({
                message: 'El producto es inexistente'
            })
        }
    } else {
        res.status(400).send({
            message: 'El Id del producto a consultar es un dato requerido'
        })
    }
}

export const createProduct = async (req,res) => {
    const product = req.body
    if(product) {
        try {
            const resultado = await serviceCreateProduct(product)
            res.status(200).send(resultado)
            /*res.status(200).send({
                message: "Producto creado correctamente"
            })*/
        } catch (error) {
            res.status(500).send({
                message: "Error interno",
                satus: error
            })
        }

    } else {
        res.status(400).send({
            message: "Es necesesario enviar información del producto"
        })
    }
}

export const deleteProduct = async (req,res) => {
    const xid = req.params.id
    if (xid) {
        const eliminado = await serviceDeleteProduct(xid)
        if(eliminado){
            res.status(200).send(eliminado)
        } else {
            res.status(404).send({
                message: "EL producto solicitado para eliminar es inexistente"
            })
        }
    } else {
        res.staus(400).send({
            message: "El id del producto a eliminar es un dato requerido"
        })
    }
}