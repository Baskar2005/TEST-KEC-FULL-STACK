let productModel = require("../Model/productSchema");

const normalizeProduct = (body) => ({
  ...body,
  title: body.title || body.name,
  name: body.name || body.title,
  thumbnail: body.thumbnail || body.image,
  image: body.image || body.thumbnail,
});

exports.postProduct = async (req, res) => {
  try {
    const product = await productModel.create(normalizeProduct(req.body));
    return res.status(201).json({ mse: "Data added...", product });
  } catch (err) {
    return res.status(500).json({ mse: "Something went wrong", Err: err });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await productModel.find();
    return res.status(200).json({ mse: "Data fetched...", product });
  } catch (err) {
    return res.status(500).json({ mse: "Something went wrong", Err: err });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).json({ mse: "Product not found..." });
    return res.status(200).json({ mse: "Data fetched...", product });
  } catch (err) {
    return res.status(500).json({ mse: "Something went wrong", Err: err });
  }
};

exports.getProductByIdAndUpdate = async (req, res) => {
  try {
    const product = await productModel.findByIdAndUpdate(
      req.params.id,
      normalizeProduct(req.body),
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ mse: "Product not found..." });
    return res.status(200).json({ mse: "Data updated successfully...", product });
  } catch (err) {
    return res.status(500).json({ mse: "Something went wrong", Err: err });
  }
};

exports.getProductByIdAndDelete = async (req, res) => {
  try {
    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ mse: "Product not found..." });
    return res.status(200).json({ mse: "Data deleted successfully..." });
  } catch (err) {
    return res.status(500).json({ mse: "Something went wrong", Err: err });
  }
};