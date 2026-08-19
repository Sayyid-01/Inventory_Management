import inventory from "../models/inventory.js";
import sequelize from "../config/database.js";


const getProducts = async (req, res) =>{
    try{
        const products = await inventory.findAll();
        res.status(200).json(products);
    }catch (error) {
        res.status(500).json(error);
    }
}

const addProduct = async (req, res) =>{
    const {name, description, price, quantity} = req.body;
    try{
        const product = await inventory.create({name, description, price, quantity});
        res.status(201).json(product);
    }catch (error) {
        res.status(500).json(error);
    }
}

const updateQuantity = async (req, res) =>{
    const {id} = req.params;
    const {quantity} = req.body;
    try{
        const product = await inventory.findByPk(id);
        if(!product){
            return res.status(404).json({message: "Product not found"});
        }
        if(quantity > product.quantity){
            return res.status(400).json({message: "Insufficient quantity"});
        }
        product.quantity -= quantity;
        await product.save();
        res.status(200).json(product);
    }catch (error) {
        res.status(500).json(error);
    }
}

export {getProducts, addProduct, updateQuantity};