// config/db.js
// Conexion centralizada a MongoDB – reutilizada por todas las tasks

const { MongoClient } = require('mongodb');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const MONGO_DB  = process.env.MONGO_DB  || 'streamhub2';

let client = null;
let db     = null;

async function connectDB() {
    if (db) return db;
    client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(MONGO_DB);
    console.log(`Conectado a MongoDB: ${MONGO_DB}`);
    return db;
}

async function closeDB() {
    if (client) {
        await client.close();
        db     = null;
        client = null;
        console.log('Conexion cerrada.');
    }
}

module.exports = { connectDB, closeDB };
