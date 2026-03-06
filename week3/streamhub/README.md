# StreamHub – MongoDB Modular

Script MongoDB por capas para gestionar contenido audiovisual.

## Estructura

```
streamhub/
├── .env
├── index.js                   <- orquesta todas las tasks
├── package.json
├── config/
│   └── db.js                  <- conexion reutilizable
├── data/
│   └── seedData.js            <- documentos de prueba
└── tasks/
    ├── task2_insert.js        <- insertOne / insertMany
    ├── task3_queries.js       <- find() con operadores
    ├── task4_updates.js       <- update / delete
    ├── task5_indexes.js       <- createIndex / indexes()
    └── task6_aggregations.js  <- pipelines aggregate
```

## Configuracion

```ini
# .env
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB=streamhub
```

## Ejecucion

```bash
npm install
node index.js
```

## Colecciones

| Coleccion    | Documentos | Descripcion                        |
|--------------|------------|------------------------------------|
| usuarios     | 5          | Perfiles con historial embebido    |
| contenido    | 10         | Peliculas y series                 |
| valoraciones | 10         | Resenas de usuarios                |
| listas       | 2          | Listas personalizadas              |

## Operadores usados

`$gt` `$lt` `$gte` `$lte` `$eq` `$in` `$and` `$or` `$regex` `$expr` `$size`
`$set` `$inc` `$push` `$addToSet` `$unwind` `$group` `$match` `$sort` `$project` `$lookup`
