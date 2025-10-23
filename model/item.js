import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    name: {type: String, required: true},
    price: {type:Number, required: true},
    quantity: {type:Number, required: true},
})

const Item = mongoose.model('Items', itemSchema);

// To make this user model available throughout our application, we export it by default
export default Item;