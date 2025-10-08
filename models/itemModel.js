const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    status: { type: Number, required: true },
  },
  {
    timestamps: true,  
  }
);

module.exports = mongoose.model("Item", itemSchema);
