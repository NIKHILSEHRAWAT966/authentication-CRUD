const productModel = require("../models/producteModel");

exports.getAllProduct = async (req, res) => {
    try {
        const userList = await productModel.find();
        res.json(userList);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
exports.addProduct = async (req,res)=>{
    try {
        const body = req.body
        const inserted = await productModel.create(body)
        // console.log(req);
       return  res.status(201).json({ message: "product inserted", user: inserted })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "add product: " + error.message })
    }
}

exports.getProductById = async (req,res)=>{
    try {
        const id = req.params.id;
        const user = await productModel.findById(id)
        console.log(id); 
        return res.json(user)
    } catch (error) {
        res.status(500).json({ error: "getProductById: " + error.message })
    }
}

exports.updateProductById = async (req,res)=>{
    try {
        const id = req.params.id;
        const body = req.body
        const updatedProduct = await productModel.findByIdAndUpdate(id,body,{new:true})
        res.json({ message: "updated product with id: " + id, user: updatedProduct

         })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message })
    }
}


exports.deleteProductById = async (req,res)=>{
    try {
        const id = req.params.id;
        const deletedProduct = await productModel.findByIdAndDelete(id)
        res.json({ message: "deleted product with id: " + id, user: deletedProduct })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message })
    }
}