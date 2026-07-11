const Product = require("../models/productModel");

exports.createProduct = async(req, res)=>{
    try{
       const {name, price, quantity} = req.body;

    if(!name || !price || !quantity){
        return res.status(400).json({message: "All fields are required"});}
    
    const newProduct = await Product.create({name, price, quantity})
        return res.status(201).json({message: "product created succesfully",
        product: newProduct
        })    
    }
    catch(error)
    {
        console.log("error")
        return res.status(500).json({message: "server error"})
    }}

exports.getProduct = async(req, res)=>{
    try{
        const allProduct = await Product.find()
        return res.status(200).json({message: "All products found succesfully",
            product: allProduct 
        })
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message: "server error"});
    }}

exports.getProductbyId = async(req, res)=>{
    try{
        const {id} = req.params;
        const foundProduct = await Product.findById(id);
    if(!foundProduct){
        return res.status(404).json({message: "product ID not found"});}

        res.status(200).json({message: "Product found successfully",
        product: foundProduct
        })
       }
    catch(error)
    {
        console.log(error)
        return res.status(500).json({message: error.message})
    }
}

exports.updateProduct = async(req, res)=>{
    try{
        const {id} = req.params;
        const updateData = req.body;

        if(!updateData || Object.keys(updateData).length===0){
            return res.status(400).json({message: "All fields are required"});}
        
        const updatedProduct = await Product.findByIdAndUpdate(id, 
            {name, price, quantity},
            {new: true}
        )
        if (!updatedProduct){
            return res.status(404).json({message: "Product is not updated"})
        }
            res.status(200).json({message: "Product updated successfully",
                product: updatedProduct
            });
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"server error", error: error.message})
    }
}

exports.deleteProduct = async(req, res)=>{
    try{
        const {id} = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if(!deletedProduct){
            return res.status(404).json({message: "product not found"})
        }
            return res.status(200).json({message: "Product deleted successfully",
                product: deletedProduct
            })
        
    }
    catch(error)
    {
        console.error(error);
        return res.status(500).json({message: "Server error", error: error.message})
    }
}