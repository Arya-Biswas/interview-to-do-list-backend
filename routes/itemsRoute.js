const express = require("express");
const router = express.Router();
const {
    createItem,listOfItems,listById,deleteById,updateItem
}= require("../controllers/itemController");
const { createItemSchema,validate } = require("../middlewares/validate");

router.post("/create",createItem);
router.put("/create",updateItem);
router.get("/listOfItems",listOfItems);
router.get("/listById/:_id",listById);
router.delete("/deleteById/:_id",deleteById)


module.exports = router;