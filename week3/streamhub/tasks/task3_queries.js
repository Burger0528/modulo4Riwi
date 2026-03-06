// tasks/task3_queries.js
// TASK 3 – Consultas find() con operadores de filtro

async function task3_queries(db) {
    console.log('\n========== TASK 3: Consultas con operadores ==========');

    // -- 3.1 $gt: peliculas con duracion mayor a 120 min ------
    const peliculasLargas = await db.collection('contenido').find({
        tipo: 'pelicula',
        duracion_min: { $gt: 120 }
    }).project({ titulo: 1, duracion_min: 1, _id: 0 }).toArray();

    console.log('\n[3.1] $gt  – Peliculas con duracion > 120 min:');
    peliculasLargas.forEach(p => console.log(`  ${p.titulo} (${p.duracion_min} min)`));

    // -- 3.2 $gte / $lte: contenido estrenado entre 2010-2020 -
    const contenidoDecada = await db.collection('contenido').find({
        anio: { $gte: 2010, $lte: 2020 }
    }).project({ titulo: 1, anio: 1, tipo: 1, _id: 0 }).toArray();

    console.log('\n[3.2] $gte/$lte – Contenido entre 2010 y 2020:');
    contenidoDecada.forEach(c => console.log(`  ${c.titulo} (${c.anio}) – ${c.tipo}`));

    // -- 3.3 $lt: contenido con calificacion menor a 4.7 ------
    const bajaCalificacion = await db.collection('contenido').find({
        calificacion_promedio: { $lt: 4.7 }
    }).project({ titulo: 1, calificacion_promedio: 1, _id: 0 }).toArray();

    console.log('\n[3.3] $lt  – Contenido con calificacion < 4.7:');
    bajaCalificacion.forEach(c => console.log(`  ${c.titulo}: ${c.calificacion_promedio}`));

    // -- 3.4 $in: contenido en generos accion o crimen --------
    const contenidoAccionCrimen = await db.collection('contenido').find({
        generos: { $in: ['accion', 'crimen'] }
    }).project({ titulo: 1, generos: 1, _id: 0 }).toArray();

    console.log('\n[3.4] $in  – Contenido de accion o crimen:');
    contenidoAccionCrimen.forEach(c => console.log(`  ${c.titulo}: [${c.generos.join(', ')}]`));

    // -- 3.5 $eq: usuarios con plan premium -------------------
    const usuariosPremium = await db.collection('usuarios').find({
        plan: { $eq: 'premium' }
    }).project({ nombre: 1, plan: 1, pais: 1, _id: 0 }).toArray();

    console.log('\n[3.5] $eq  – Usuarios con plan premium:');
    usuariosPremium.forEach(u => console.log(`  ${u.nombre} (${u.pais})`));

    // -- 3.6 $and: pelicula + idioma ingles + calificacion alta
    const topIngles = await db.collection('contenido').find({
        $and: [
            { tipo: 'pelicula' },
            { idioma: 'ingles' },
            { calificacion_promedio: { $gte: 4.7 } }
        ]
    }).project({ titulo: 1, calificacion_promedio: 1, idioma: 1, _id: 0 }).toArray();

    console.log('\n[3.6] $and – Peliculas en ingles con calificacion >= 4.7:');
    topIngles.forEach(c => console.log(`  ${c.titulo}: ${c.calificacion_promedio}`));

    // -- 3.7 $or: contenido en espanol o aleman ---------------
    const idiomasLatam = await db.collection('contenido').find({
        $or: [
            { idioma: 'espanol' },
            { idioma: 'aleman' }
        ]
    }).project({ titulo: 1, idioma: 1, _id: 0 }).toArray();

    console.log('\n[3.7] $or  – Contenido en espanol o aleman:');
    idiomasLatam.forEach(c => console.log(`  ${c.titulo} (${c.idioma})`));

    // -- 3.8 $regex: titulos que contienen la letra "a" -------
    const porRegex = await db.collection('contenido').find({
        titulo: { $regex: /a/i }
    }).project({ titulo: 1, _id: 0 }).toArray();

    console.log('\n[3.8] $regex – Titulos que contienen la letra "a":');
    porRegex.forEach(c => console.log(`  ${c.titulo}`));

    // -- 3.9 $expr + $size: usuarios con mas de 5 vistos ------
    const usuariosActivos = await db.collection('usuarios').find({
        $expr: { $gt: [ { $size: '$historial' }, 5 ] }
    }).project({ nombre: 1, historial: 1, _id: 0 }).toArray();

    console.log('\n[3.9] $expr/$size – Usuarios con mas de 5 contenidos vistos:');
    usuariosActivos.forEach(u => console.log(`  ${u.nombre}: ${u.historial.length} vistos`));

    console.log('\nTask 3 completada.');
}

module.exports = task3_queries;
