/**
 * La capa de servicios encapsula la lógica del negocio
 * 
 */

import { getProductBySku, modelGetAllProducts, modelGetProductById } from "../models/products.model.js"

export const serviceGetAllProducts = async (consulta) => {
    if(consulta) {
        // En caso de recibir una query params llamo a la función que busca por sku
        const productosConsultados = await getProductBySku(consulta)
        return productosConsultados
    } else {
        // En caso de no recibir nada localiza todos los productos
        const productos = await modelGetAllProducts()
        return productos
    }
}

export const serviceGetproductById = async (id) => {
    // Localiza un producto por su ID 
    const producto = await modelGetProductById(id)
    return producto
}

export const serviceCreateProduct = (productData) => {
    const nuevoProducto = {
        id: productos.length+1,
        name: productData.name,
        price: productData.price
    }
    productos.push(nuevoProducto)
    return nuevoProducto 
}
