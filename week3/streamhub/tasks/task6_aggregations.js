// tasks/task6_aggregations.js
// TASK 6 – Pipelines de agregacion

async function task6_aggregations(db) {
    console.log('\n========== TASK 6: Agregaciones ==========');

    // -- 6.1 Top contenido por promedio de valoraciones -------
    // Etapas: $group > $sort > $limit > $lookup > $unwind > $project
    const topContenido = await db.collection('valoraciones').aggregate([
        {
            $group: {
                _id:                '$contenido_id',
                promedio_puntuacion: { $avg: '$puntuacion' },
                total_valoraciones:  { $sum: 1 },
                total_votos_utiles:  { $sum: '$util_votos' }
            }
        },
        { $sort: { promedio_puntuacion: -1 } },
        { $limit: 5 },
        {
            $lookup: {
                from:         'contenido',
                localField:   '_id',
                foreignField: '_id',
                as:           'info'
            }
        },
        { $unwind: '$info' },
        {
            $project: {
                _id:                 0,
                titulo:              '$info.titulo',
                tipo:                '$info.tipo',
                promedio_puntuacion: { $round: ['$promedio_puntuacion', 2] },
                total_valoraciones:  1,
                total_votos_utiles:  1
            }
        }
    ]).toArray();

    console.log('\n[6.1] Top 5 contenido mejor valorado ($group, $sort, $lookup, $unwind, $project):');
    topContenido.forEach((c, i) =>
        console.log(`  ${i + 1}. ${c.titulo} (${c.tipo}) | Promedio: ${c.promedio_puntuacion} | Valoraciones: ${c.total_valoraciones}`)
    );

    // -- 6.2 Usuarios mas activos: contenidos completados -----
    // Etapas: $unwind > $match > $group > $sort > $project
    const usuariosTop = await db.collection('usuarios').aggregate([
        { $unwind: '$historial' },
        { $match: { 'historial.progreso_pct': 100 } },
        {
            $group: {
                _id:                  '$_id',
                nombre:               { $first: '$nombre' },
                plan:                 { $first: '$plan' },
                pais:                 { $first: '$pais' },
                contenidos_completos: { $sum: 1 }
            }
        },
        { $sort: { contenidos_completos: -1 } },
        {
            $project: {
                _id:                  0,
                nombre:               1,
                plan:                 1,
                pais:                 1,
                contenidos_completos: 1
            }
        }
    ]).toArray();

    console.log('\n[6.2] Usuarios por contenidos completados al 100% ($unwind, $match, $group, $sort):');
    usuariosTop.forEach((u, i) =>
        console.log(`  ${i + 1}. ${u.nombre} (${u.plan} / ${u.pais}) | Completados: ${u.contenidos_completos}`)
    );

    // -- 6.3 Reporte de generos: conteo y calificacion media --
    // Etapas: $unwind generos > $group > $sort > $project
    const reporteGeneros = await db.collection('contenido').aggregate([
        { $unwind: '$generos' },
        {
            $group: {
                _id:                   '$generos',
                total_titulos:         { $sum: 1 },
                calificacion_promedio: { $avg: '$calificacion_promedio' },
                anio_mas_reciente:     { $max: '$anio' }
            }
        },
        { $sort: { total_titulos: -1 } },
        {
            $project: {
                _id:                   0,
                genero:                '$_id',
                total_titulos:         1,
                calificacion_promedio: { $round: ['$calificacion_promedio', 2] },
                anio_mas_reciente:     1
            }
        }
    ]).toArray();

    console.log('\n[6.3] Reporte por genero ($unwind, $group, $sort, $project):');
    reporteGeneros.forEach(g =>
        console.log(`  ${g.genero.padEnd(20)} | Titulos: ${g.total_titulos} | Cal: ${g.calificacion_promedio} | Mas reciente: ${g.anio_mas_reciente}`)
    );

    // -- 6.4 Distribucion de usuarios por plan ----------------
    // Etapas: $group > $sort > $project
    const distribPlan = await db.collection('usuarios').aggregate([
        {
            $group: {
                _id:    '$plan',
                total:  { $sum: 1 },
                paises: { $addToSet: '$pais' }
            }
        },
        { $sort: { total: -1 } },
        {
            $project: {
                _id:    0,
                plan:   '$_id',
                total:  1,
                paises: 1
            }
        }
    ]).toArray();

    console.log('\n[6.4] Distribucion de usuarios por plan ($group, $addToSet):');
    distribPlan.forEach(p =>
        console.log(`  Plan: ${p.plan.padEnd(15)} | Usuarios: ${p.total} | Paises: ${p.paises.join(', ')}`)
    );

    // -- 6.5 Actividad mensual: reproducciones por mes --------
    // Etapas: $unwind > $group con $year/$month > $sort > $project
    const actividadMensual = await db.collection('usuarios').aggregate([
        { $unwind: '$historial' },
        {
            $group: {
                _id: {
                    anio: { $year:  '$historial.fecha_visto' },
                    mes:  { $month: '$historial.fecha_visto' }
                },
                reproducciones:  { $sum: 1 },
                usuarios_unicos: { $addToSet: '$_id' }
            }
        },
        { $sort: { '_id.anio': 1, '_id.mes': 1 } },
        {
            $project: {
                _id:            0,
                periodo:        { $concat: [ { $toString: '$_id.anio' }, '-', { $toString: '$_id.mes' } ] },
                reproducciones: 1,
                usuarios_unicos: { $size: '$usuarios_unicos' }
            }
        }
    ]).toArray();

    console.log('\n[6.5] Actividad mensual de reproducciones ($unwind, $group, $year/$month):');
    actividadMensual.forEach(m =>
        console.log(`  ${m.periodo.padEnd(10)} | Reproducciones: ${m.reproducciones} | Usuarios unicos: ${m.usuarios_unicos}`)
    );

    console.log('\nTask 6 completada.');
}

module.exports = task6_aggregations;
