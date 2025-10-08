const Item = require("../models/itemModel");
const mongoose = require("mongoose");


const createItem = async (req, res) => {
  try {
    const { title, status } = req.body;

    const newItem = new Item({ title, status });
    const savedItem = await newItem.save();

    return res.status(201).json({
      data: savedItem,
      message: "Item created successfully",
    });
  } catch (err) {
    return res.status(400).json({
      message: err?.message || "Failed to create item",
    });
  }
};


const updateItem = async (req, res) => {
  try {
    const { _id } = req.params;
    const { title, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const updatedItem = await Item.findByIdAndUpdate(
      _id,
      { title, status },
      { new: true }  
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({
      data: updatedItem,
      message: "Item updated successfully",
    });
  } catch (err) {
    return res.status(400).json({
      message: err?.message || "Failed to update item",
    });
  }
};


const listOfItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 }); 

    return res.status(200).json({
      message: "List of items fetched successfully",
      data: items,
    });
  } catch (err) {
    return res.status(400).json({
      message: err?.message || "Failed to fetch items",
    });
  }
};


const listById = async (req, res) => {
  try {
    const { _id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(_id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({
      message: "Item fetched successfully",
      data: item,
    });
  } catch (err) {
    return res.status(400).json({
      message: err?.message || "Failed to fetch item",
    });
  }
};


const deleteById = async (req, res) => {
  try {
    const { _id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const deletedItem = await Item.findByIdAndDelete(_id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({
      message: "Item deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      message: err?.message || "Failed to delete item",
    });
  }
};

module.exports = {
  createItem,
  updateItem,
  listOfItems,
  listById,
  deleteById,
};
