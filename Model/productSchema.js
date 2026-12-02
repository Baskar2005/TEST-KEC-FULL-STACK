let mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    image: { type: String, default: '' },
    thumbnail: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('product', productSchema);