/**
 * Modelo de datos
 */

import { db } from "../data/data.js";
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc, query, where } from "firebase/firestore";
// Obtengo la coleccion de productos que es usado en obtener todos los productos o localizar por query params sku
const productsCollection = collection(db, 'products')

// Retorna todos los elementos de mi colecccoion
export const modelGetAllProducts = async () => {
    try {
        const querySnapShot = await getDocs(productsCollection)
        return querySnapShot.docs.map(doc => ({id: doc.id, ...doc.data()}))        
    } catch (error) {
        console.log(`Error obteniendo documentos de la coleccion Products: ${error}`)
        throw error
    }
}

// Localiza un registro por ID ()
export const modelGetProductById = async (id) => {
    try {
        const referencia = doc(db,"products",id)
        const docSnap = await getDoc(referencia)
        if(docSnap.exists()) {
            // Existe el registro
            return {id: docSnap.id, ...docSnap.data()}
        } else {
            return null;
        }
    } catch (error) {
        console.error(`Error al obtener los datos del ID : ${id}`)
        throw error        
    }
}

// Localiza un registro por SKU
export const getProductBySku = async (idSku) => {
    try {
        // Genero una query por el campo sku que sea igual al ID para la referencia
        const q = query(productsCollection,where("sku","==",idSku))
        const querySnapShot = await getDocs(q)
        if(!querySnapShot.empty) {
            // Existe el registro
            return  querySnapShot.docs.map(item => ({id: item.id, ...item.data()}))
        } else {
            // Retorna un objeto vacío
            return {};
        }
    } catch (error) {
        console.error(`Error al obtener los datos del ID : ${idSku}`,error)
        throw error        
    }
}
// Guardado de datos en una coleccion
export const modelCreateProduct = async (productAdd) => {
    try {
        const docRef = await addDoc(productsCollection,productAdd)
        return {id: docRef.id, ...productAdd}
    } catch (error) {
        console.log("Error al crear un nuevo registro", error)
        throw error
    }
}

// Eliminar un registro
export const modelDeleteProduct = async (id) => {
    try {
        const referencia = doc(db,"products",id)
        const docSnap = await getDoc(referencia)
        if(docSnap.exists()){
            const docRef = doc(productsCollection,id)
            await deleteDoc(docRef)
            return {
                message: `Producto ID: ${id} Eliminado satisfactoriamente`
            }
        } else {
            return {message: `El id ${id} es inexistente`}
        }
    } catch (error) {
        console.log("Error al eliminar ", error)
        throw error
    }
}