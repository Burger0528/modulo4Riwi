// tasks/task2_insert.js
// TASK 2 – Insercion de datos con insertOne e insertMany

const { usuarios, contenido, buildValoraciones, buildListas } = require('../data/seedData');

async function task2_insert(db) {
    console.log('\n========== TASK 2: Insercion de datos ==========');

    // Limpiar colecciones previas para re-ejecucion sin errores
    await db.collection('usuarios').drop().catch(() => {});
    await db.collection('contenido').drop().catch(() => {});
    await db.collection('valoraciones').drop().catch(() => {});
    await db.collection('listas').drop().catch(() => {});
    console.log('Colecciones anteriores eliminadas.');

    // -- insertMany: usuarios --------------------------------
    const resUsuarios = await db.collection('usuarios').insertMany(usuarios);
    const uIds = Object.values(resUsuarios.insertedIds);
    console.log(`insertMany > usuarios:     ${resUsuarios.insertedCount} documentos`);

    // -- insertMany: contenido (peliculas y series) ----------
    const resContenido = await db.collection('contenido').insertMany(contenido);
    console.log(`insertMany > contenido:    ${resContenido.insertedCount} documentos`);

    // -- insertMany: valoraciones (dependen de uIds) ---------
    const valoraciones = buildValoraciones(uIds);
    const resVal = await db.collection('valoraciones').insertMany(valoraciones);
    console.log(`insertMany > valoraciones: ${resVal.insertedCount} documentos`);

    // -- insertOne: listas (dos listas independientes) -------
    const listas = buildListas(uIds);
    await db.collection('listas').insertOne(listas[0]);
    await db.collection('listas').insertOne(listas[1]);
    console.log('insertOne  > listas:       2 documentos');

    console.log('Task 2 completada.');
    return uIds; // retorna los ids para uso en otras tasks si se necesita
}

module.exports = task2_insert;
