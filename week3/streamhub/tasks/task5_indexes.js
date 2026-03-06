// tasks/task5_indexes.js
// TASK 5 – Creacion y verificacion de indices

async function task5_indexes(db) {
    console.log('\n========== TASK 5: Indices ==========');

    // -- 5.1 Indice sobre titulo (busquedas por nombre) --------
    // Justificacion: el campo titulo es el mas consultado en
    // busquedas de catalogo; sin indice hace collection scan.
    await db.collection('contenido').createIndex(
        { titulo: 1 },
        { name: 'idx_contenido_titulo' }
    );
    console.log('[5.1] idx_contenido_titulo        – busquedas frecuentes por titulo');

    // -- 5.2 Indice sobre generos (consultas $in frecuentes) ---
    // Justificacion: generos es un array; MongoDB indexa cada
    // elemento individualmente (multikey index), acelerando $in.
    await db.collection('contenido').createIndex(
        { generos: 1 },
        { name: 'idx_contenido_generos' }
    );
    console.log('[5.2] idx_contenido_generos       – filtros $in por genero');

    // -- 5.3 Indice sobre calificacion_promedio (ranking) ------
    // Justificacion: los listados de "top contenido" ordenan
    // por este campo de forma descendente constantemente.
    await db.collection('contenido').createIndex(
        { calificacion_promedio: -1 },
        { name: 'idx_contenido_calificacion_desc' }
    );
    console.log('[5.3] idx_contenido_calificacion  – ranking y top contenidos');

    // -- 5.4 Indice unique sobre email de usuario --------------
    // Justificacion: el login busca por email; unique garantiza
    // que no existan dos cuentas con el mismo correo.
    await db.collection('usuarios').createIndex(
        { email: 1 },
        { unique: true, name: 'idx_usuario_email_unique' }
    );
    console.log('[5.4] idx_usuario_email_unique    – login y unicidad de email');

    // -- 5.5 Indice compuesto unique valoraciones --------------
    // Justificacion: evita que un usuario valore el mismo
    // contenido mas de una vez. Tambien acelera consultas
    // "dame las valoraciones del usuario X para el contenido Y".
    await db.collection('valoraciones').createIndex(
        { usuario_id: 1, contenido_id: 1 },
        { unique: true, name: 'idx_val_usuario_contenido_unique' }
    );
    console.log('[5.5] idx_val_usuario_contenido   – una valoracion por usuario/contenido');

    // -- 5.6 Verificar indices existentes ----------------------
    console.log('\n[5.6] Verificacion con getIndexes():');

    const idxContenido    = await db.collection('contenido').indexes();
    const idxUsuarios     = await db.collection('usuarios').indexes();
    const idxValoraciones = await db.collection('valoraciones').indexes();

    console.log('  contenido:');
    idxContenido.forEach(i => console.log(`    - ${i.name}`));
    console.log('  usuarios:');
    idxUsuarios.forEach(i => console.log(`    - ${i.name}`));
    console.log('  valoraciones:');
    idxValoraciones.forEach(i => console.log(`    - ${i.name}`));

    console.log('\nTask 5 completada.');
}

module.exports = task5_indexes;
