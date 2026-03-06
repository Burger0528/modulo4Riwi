// index.js
// Punto de entrada – orquesta todas las tasks en orden

const { connectDB, closeDB } = require('./config/db');

const task2 = require('./tasks/task2_insert');
const task3 = require('./tasks/task3_queries');
const task4 = require('./tasks/task4_updates');
const task5 = require('./tasks/task5_indexes');
const task6 = require('./tasks/task6_aggregations');

async function main() {
    const db = await connectDB();

    await task2(db);
    await task3(db);
    await task4(db);
    await task5(db);
    await task6(db);

    await closeDB();
}

main().catch(err => {
    console.error('Error fatal:', err.message);
    process.exit(1);
});
