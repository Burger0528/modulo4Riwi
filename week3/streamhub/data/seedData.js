// data/seedData.js
// Documentos de prueba separados de la logica de insercion

const usuarios = [
    {
        nombre: 'Ana Torres',
        email: 'ana.torres@mail.com',
        pais: 'Colombia',
        plan: 'premium',
        fecha_registro: new Date('2022-03-15'),
        historial: [
            { contenido_id: 'c001', fecha_visto: new Date('2024-01-10'), progreso_pct: 100 },
            { contenido_id: 'c002', fecha_visto: new Date('2024-01-15'), progreso_pct: 100 },
            { contenido_id: 'c003', fecha_visto: new Date('2024-02-01'), progreso_pct: 75  },
            { contenido_id: 'c004', fecha_visto: new Date('2024-02-10'), progreso_pct: 100 },
            { contenido_id: 'c005', fecha_visto: new Date('2024-03-05'), progreso_pct: 50  },
            { contenido_id: 'c006', fecha_visto: new Date('2024-03-20'), progreso_pct: 100 }
        ]
    },
    {
        nombre: 'Carlos Medina',
        email: 'carlos.m@mail.com',
        pais: 'Mexico',
        plan: 'basico',
        fecha_registro: new Date('2023-07-01'),
        historial: [
            { contenido_id: 'c001', fecha_visto: new Date('2024-01-20'), progreso_pct: 100 },
            { contenido_id: 'c003', fecha_visto: new Date('2024-02-05'), progreso_pct: 60  },
            { contenido_id: 'c007', fecha_visto: new Date('2024-04-01'), progreso_pct: 100 }
        ]
    },
    {
        nombre: 'Laura Gomez',
        email: 'laura.g@mail.com',
        pais: 'Argentina',
        plan: 'premium',
        fecha_registro: new Date('2021-11-20'),
        historial: [
            { contenido_id: 'c002', fecha_visto: new Date('2024-01-05'),  progreso_pct: 100 },
            { contenido_id: 'c004', fecha_visto: new Date('2024-01-25'),  progreso_pct: 100 },
            { contenido_id: 'c005', fecha_visto: new Date('2024-02-15'),  progreso_pct: 100 },
            { contenido_id: 'c006', fecha_visto: new Date('2024-03-10'),  progreso_pct: 100 },
            { contenido_id: 'c008', fecha_visto: new Date('2024-03-25'),  progreso_pct: 90  },
            { contenido_id: 'c009', fecha_visto: new Date('2024-04-02'),  progreso_pct: 100 },
            { contenido_id: 'c010', fecha_visto: new Date('2024-04-10'),  progreso_pct: 100 }
        ]
    },
    {
        nombre: 'Pedro Sanchez',
        email: 'pedro.s@mail.com',
        pais: 'Colombia',
        plan: 'familiar',
        fecha_registro: new Date('2023-01-10'),
        historial: [
            { contenido_id: 'c001', fecha_visto: new Date('2024-02-20'), progreso_pct: 100 },
            { contenido_id: 'c010', fecha_visto: new Date('2024-03-01'), progreso_pct: 100 }
        ]
    },
    {
        nombre: 'Sofia Reyes',
        email: 'sofia.r@mail.com',
        pais: 'Chile',
        plan: 'premium',
        fecha_registro: new Date('2022-08-05'),
        historial: [
            { contenido_id: 'c003', fecha_visto: new Date('2024-01-12'), progreso_pct: 100 },
            { contenido_id: 'c006', fecha_visto: new Date('2024-02-28'), progreso_pct: 100 },
            { contenido_id: 'c007', fecha_visto: new Date('2024-03-15'), progreso_pct: 100 },
            { contenido_id: 'c008', fecha_visto: new Date('2024-04-05'), progreso_pct: 80  },
            { contenido_id: 'c009', fecha_visto: new Date('2024-04-08'), progreso_pct: 100 },
            { contenido_id: 'c010', fecha_visto: new Date('2024-04-12'), progreso_pct: 100 }
        ]
    }
];

const contenido = [
    {
        _id: 'c001',
        titulo: 'Pelicula 1',
        tipo: 'pelicula',
        generos: ['ciencia ficcion', 'accion', 'thriller'],
        anio: 2010,
        duracion_min: 148,
        director: 'Christopher Nolan',
        reparto: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'],
        idioma: 'ingles',
        calificacion_promedio: 4.8,
        estado: 'activo'
    },
    {
        _id: 'c002',
        titulo: 'Pelicula 2',
        tipo: 'pelicula',
        generos: ['drama', 'thriller', 'comedia negra'],
        anio: 2019,
        duracion_min: 132,
        director: 'Bong Joon-ho',
        reparto: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
        idioma: 'coreano',
        calificacion_promedio: 4.9,
        estado: 'activo'
    },
    {
        _id: 'c003',
        titulo: 'Pelicula 3',
        tipo: 'pelicula',
        generos: ['ciencia ficcion', 'drama', 'aventura'],
        anio: 2014,
        duracion_min: 169,
        director: 'Christopher Nolan',
        reparto: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
        idioma: 'ingles',
        calificacion_promedio: 4.7,
        estado: 'activo'
    },
    {
        _id: 'c004',
        titulo: 'Pelicula 4',
        tipo: 'pelicula',
        generos: ['fantasia', 'drama', 'guerra'],
        anio: 2006,
        duracion_min: 118,
        director: 'Guillermo del Toro',
        reparto: ['Ivana Baquero', 'Sergi Lopez', 'Maribel Verdu'],
        idioma: 'espanol',
        calificacion_promedio: 4.6,
        estado: 'activo'
    },
    {
        _id: 'c005',
        titulo: 'Pelicula 5',
        tipo: 'pelicula',
        generos: ['crimen', 'drama'],
        anio: 1994,
        duracion_min: 154,
        director: 'Quentin Tarantino',
        reparto: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
        idioma: 'ingles',
        calificacion_promedio: 4.7,
        estado: 'activo'
    },
    {
        _id: 'c006',
        titulo: 'Pelicula 6',
        tipo: 'pelicula',
        generos: ['animacion', 'familiar', 'musical'],
        anio: 2017,
        duracion_min: 105,
        director: 'Lee Unkrich',
        reparto: ['Anthony Gonzalez', 'Gael Garcia Bernal', 'Benjamin Bratt'],
        idioma: 'espanol',
        calificacion_promedio: 4.8,
        estado: 'activo'
    },
    {
        _id: 'c007',
        titulo: 'Serie 1',
        tipo: 'serie',
        generos: ['crimen', 'drama', 'thriller'],
        anio: 2008,
        duracion_min: 47,
        director: 'Vince Gilligan',
        reparto: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn'],
        idioma: 'ingles',
        calificacion_promedio: 5.0,
        temporadas: 5,
        estado: 'activo'
    },
    {
        _id: 'c008',
        titulo: 'Serie 2',
        tipo: 'serie',
        generos: ['ciencia ficcion', 'misterio', 'thriller'],
        anio: 2017,
        duracion_min: 52,
        director: 'Baran bo Odar',
        reparto: ['Louis Hofmann', 'Oliver Masucci', 'Karoline Eichhorn'],
        idioma: 'aleman',
        calificacion_promedio: 4.9,
        temporadas: 3,
        estado: 'activo'
    },
    {
        _id: 'c009',
        titulo: 'Serie 3',
        tipo: 'serie',
        generos: ['accion', 'drama', 'thriller'],
        anio: 2021,
        duracion_min: 55,
        director: 'Hwang Dong-hyuk',
        reparto: ['Lee Jung-jae', 'Park Hae-soo', 'Wi Ha-jun'],
        idioma: 'coreano',
        calificacion_promedio: 4.6,
        temporadas: 2,
        estado: 'activo'
    },
    {
        _id: 'c010',
        titulo: 'Pelicula 7',
        tipo: 'pelicula',
        generos: ['accion', 'ciencia ficcion', 'aventura'],
        anio: 2019,
        duracion_min: 181,
        director: 'Anthony Russo',
        reparto: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        idioma: 'ingles',
        calificacion_promedio: 4.5,
        estado: 'activo'
    }
];

// Las valoraciones se construyen despues de insertar usuarios
// para poder referenciar sus _id reales
function buildValoraciones(uIds) {
    return [
        { usuario_id: uIds[0], contenido_id: 'c001', puntuacion: 5, comentario: 'Obra maestra del cine moderno',            fecha: new Date('2024-01-11'), util_votos: 42 },
        { usuario_id: uIds[0], contenido_id: 'c002', puntuacion: 5, comentario: 'Increible guion y actuaciones',            fecha: new Date('2024-01-16'), util_votos: 38 },
        { usuario_id: uIds[0], contenido_id: 'c003', puntuacion: 5, comentario: 'Visualmente impresionante',                fecha: new Date('2024-02-02'), util_votos: 29 },
        { usuario_id: uIds[1], contenido_id: 'c001', puntuacion: 4, comentario: 'Muy buena pero algo confusa',              fecha: new Date('2024-01-21'), util_votos: 15 },
        { usuario_id: uIds[1], contenido_id: 'c003', puntuacion: 5, comentario: 'La mejor pelicula de ciencia ficcion',     fecha: new Date('2024-02-06'), util_votos: 20 },
        { usuario_id: uIds[2], contenido_id: 'c004', puntuacion: 5, comentario: 'Una joya del cine hispanohablante',        fecha: new Date('2024-01-26'), util_votos: 55 },
        { usuario_id: uIds[2], contenido_id: 'c008', puntuacion: 5, comentario: 'La serie alemana mas compleja que he visto', fecha: new Date('2024-03-26'), util_votos: 61 },
        { usuario_id: uIds[3], contenido_id: 'c001', puntuacion: 3, comentario: 'Interesante pero muy larga',               fecha: new Date('2024-02-21'), util_votos: 8  },
        { usuario_id: uIds[4], contenido_id: 'c007', puntuacion: 5, comentario: 'La mejor serie de todos los tiempos',      fecha: new Date('2024-03-16'), util_votos: 77 },
        { usuario_id: uIds[4], contenido_id: 'c009', puntuacion: 4, comentario: 'Muy entretenida aunque predecible',        fecha: new Date('2024-04-09'), util_votos: 33 }
    ];
}

function buildListas(uIds) {
    return [
        {
            usuario_id: uIds[0],
            nombre: 'Mis favoritas de Nolan',
            contenidos_ids: ['c001', 'c003'],
            fecha_creacion: new Date('2024-03-01')
        },
        {
            usuario_id: uIds[2],
            nombre: 'Para ver este fin de semana',
            contenidos_ids: ['c005', 'c007', 'c010'],
            fecha_creacion: new Date('2024-04-01')
        }
    ];
}

module.exports = { usuarios, contenido, buildValoraciones, buildListas };
