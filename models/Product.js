const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    priceUsd: { type: Number, required: true },
    source: { type: String, default: 'Amazon' },
    category: { type: String, default: 'general' },
    imageUrl: { type: String, default: '' },
    isFeatured: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
