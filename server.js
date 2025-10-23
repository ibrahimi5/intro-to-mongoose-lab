import express from "express";
import 'dotenv/config';
import morgan from 'morgan';
import mongoose from 'mongoose';

import Item from './model/item.js';

const app = express();

// * Middleware
app.use(express.urlencoded());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/items', async (req, res) => {
  const items = await Item.find()
  res.render('items/index.ejs', { items: items })
});

app.get('/items/new', (req, res) => {
  res.render('items/new.ejs')
});

app.get('/items/:itemId', async (req, res) => {
  const itemId = req.params.itemId
  const item = await Item.findById(itemId)
  res.render('items/show.ejs', { item })
});

app.post('/items', async (req, res) => {
  try {
    const item = await Item.create(req.body)
    res.redirect(`/items/${item._id}`)
  } catch (error) {
    console.log(error)
  }
});


const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Database connection established!')
  } catch (error) {
    console.error('🚨 An error occurred 🚨')
    console.error(error)
  }
}

connect();


app.listen(3000, () =>console.log("Server running on port 3000"));

