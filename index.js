import a from 'mongodb';
import http from 'http'
import express from 'express'
import env from 'dotenv'
env.config()

const app = express();
const PORT = process.env.PORT || 3020;
console.log(process.env.MONGO_URL)
// const router = express.Router();
const server = http.createServer(app);
const mongo = new a.MongoClient(process.env.MONGO_URL);


async function connectDB() {
  try {
    await mongo.connect();
    const db = mongo.db("mydatabase");
    console.log("Connection success")
    return db;
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

app.get('/users', (req, res) => {
    res.json({ message: 'Welcome to Express Starter API', uptime: process.uptime() });
    mongo.db('users').collection('users').insertOne({firstName: 'Hello', lastName: 'World!', uptime: process.uptime()})
});

app.get('/catalog', (req, res) => {
    res.json({ message: 'Welcome to Express Starter API', uptime: process.uptime() });
});

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
    connectDB();
});