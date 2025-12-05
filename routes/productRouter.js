// const getAllUsers = require("../controllers/usersController");

const { addProduct, getAllProduct, getProductById, updateProductById, deleteProductById } = require("../controllers/productController");
const { authMiddleware } = require("../middlewares/router/authMiddleware");

const productrouter = require("express").Router()

productrouter.post("/", addProduct);
productrouter.use(authMiddleware);
productrouter.get("/", getAllProduct);
productrouter.get("/getid/:id", getProductById);
productrouter.put("/updateid/:id", updateProductById)
productrouter.delete("/deleteid/:id",deleteProductById)


module.exports = productrouter;