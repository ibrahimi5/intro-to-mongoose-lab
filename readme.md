# Express + Mongoose Assignment

## Objective

Your task is to build a simple web server using **Express** and **Mongoose**. By the end of this assignment, you should have a basic RESTful web server connected to a MongoDB database.

---

## Instructions

### 1. Create a Basic Express Server

- Create a file called `server.js`
- Initialize a new Node.js project:
  ```bash
  npm init -y
  ```
- Install Express:
  ```bash
  npm i express
  ```
- Set up a basic Express server that listens on a port and responds with a message at the root route (`/`).

---

### 2. Connect to MongoDB via Mongoose (Using a `.env` File)

- Install Mongoose and dotenv:
  ```bash
  npm i mongoose dotenv
  ```
- Create a `.env` file in your root directory and add your MongoDB connection string (don't forget to add a database name between the `/?` part of the connection string, i.e. `.../mongoose-books?...`):
  ```
  MONGODB_URI=your_mongodb_connection_string
  ```
- Load your `.env` variables in your server file using `dotenv`:
  ```js
  import 'dotenv/config'
  ```
- Use `mongoose.connect()` to connect to your database.

---

### 3. Define a Schema of Your Choosing

- In your server.js file (for now), define a schema using `mongoose.Schema`
- Choose a topic (e.g. recipes, movies, products) and create relevant fields. Avoid using books for this exercise.

---

### 4. Define a Corresponding Model

- Define a model using:
  ```js
  const ModelName = mongoose.model('ModelName', schema);
  ```

---

### 5. Add 5 Routes

Set up the following routes using Express, replacing `items` for your own resource name. Don't forget to pluralise the resource name in the path:

| Route       | Method | Description           |
|-------------|--------|-----------------------|
| `/items`    | GET    | Index - list all      |
| `/items/:id`| GET    | Show - single item    |
| `/items/new`| GET    | Render a create form  |
| `/items`    | POST   | Create a new item     |

---

## Hints and Tips
### HTML Forms
HTML Forms require 2 attributes:
1. `action` - this corresponds to the path of a RESTful route
2. `method` - this corresponds to the method of a RESTful route
```js
<form action="/items" method="POST">
  ...
</form>
```

### Parsing form data
Don't forget to add the following middleware **before** your routes in `server.js` to make the form data available as an object on `req.body`:
```js
app.use(express.urlencoded())
```

---

## Submission

Submit your project folder with all code included. Make sure you’ve:

- Connected to MongoDB successfully
- Defined a schema and model
- Implemented all 5 routes
- Used a `.env` file to store sensitive data

Happy coding!