// tasks/task4_updates.js
// TASK 4 – Actualizaciones y eliminaciones

async function task4_updates(db) {
    console.log('\n========== TASK 4: Actualizaciones y eliminaciones ==========');

    // -- 4.1 updateOne + $set: nueva calificacion a Inception --
    const up1 = await db.collection('contenido').updateOne(
        { _id: 'c001' },
        { $set: { calificacion_promedio: 4.9 } }
    );
    console.log(`\n[4.1] updateOne $set – Calificacion de Inception actualizada: ${up1.modifiedCount} doc`);

    // -- 4.2 updateOne + $set: marcar Breaking Bad destacada ---
    const up2 = await db.collection('contenido').updateOne(
        { _id: 'c007' },
        { $set: { destacado: true } }
    );
    console.log(`[4.2] updateOne $set – Breaking Bad marcada destacada:         ${up2.modifiedCount} doc`);

    // -- 4.3 updateMany + $inc: subir 0.1 calificacion Nolan --
    const up3 = await db.collection('contenido').updateMany(
        { director: 'Christopher Nolan', calificacion_promedio: { $lt: 5 } },
        { $inc: { calificacion_promedio: 0.1 } }
    );
    console.log(`[4.3] updateMany $inc – Peliculas de Nolan +0.1 calificacion:  ${up3.modifiedCount} docs`);

    // -- 4.4 updateMany + $set: upgrade de plan en Colombia ----
    const up4 = await db.collection('usuarios').updateMany(
        { plan: 'premium', pais: 'Colombia' },
        { $set: { plan: 'premium_plus' } }
    );
    console.log(`[4.4] updateMany $set – Usuarios Colombia premium->premium_plus: ${up4.modifiedCount} docs`);

    // -- 4.5 updateOne + $push: agregar item al historial ------
    const up5 = await db.collection('usuarios').updateOne(
        { email: 'carlos.m@mail.com' },
        {
            $push: {
                historial: {
                    contenido_id: 'c009',
                    fecha_visto:  new Date(),
                    progreso_pct: 30
                }
            }
        }
    );
    console.log(`[4.5] updateOne $push – Nuevo historial a Carlos Medina:        ${up5.modifiedCount} doc`);

    // -- 4.6 deleteOne: eliminar valoracion con pocos votos ----
    const del1 = await db.collection('valoraciones').deleteOne({
        util_votos: { $lt: 10 }
    });
    console.log(`\n[4.6] deleteOne – Valoracion con util_votos < 10 eliminada:   ${del1.deletedCount} doc`);

    // -- 4.7 deleteMany: eliminar contenido inactivo -----------
    // Primero insertamos un documento inactivo para demostrarlo
    await db.collection('contenido').insertOne({
        _id: 'c099',
        titulo: 'Contenido de prueba',
        tipo: 'pelicula',
        generos: ['drama'],
        anio: 2000,
        duracion_min: 90,
        director: 'Director Test',
        reparto: [],
        idioma: 'ingles',
        calificacion_promedio: 1.0,
        estado: 'inactivo'
    });
    const del2 = await db.collection('contenido').deleteMany({ estado: 'inactivo' });
    console.log(`[4.7] deleteMany – Contenido inactivo eliminado:                ${del2.deletedCount} doc`);

    console.log('\nTask 4 completada.');
}

module.exports = task4_updates;
