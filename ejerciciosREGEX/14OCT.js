//EJERCICIOS BASICOS//
// 1. Encuentra todos los municipios que empiezan por “San”.//
db.municipios.find({ nombre: /^San/ });

// 2. Lista los municipios que terminan en “ito”.//
db.municipios.find({ nombre: /ito$/ });

// 3. Busca los municipios cuyo nombre contenga la palabra “Valle”.//
db.municipios.find({ nombre: /Valle/ });

// 4. Devuelve los municipios cuyo nombre empiece por vocal.//
db.municipios.find({ nombre: /^[AEIOUaeiou]/ });

// 5. Filtra los municipios que terminen en “al” o “el”.//
db.municipios.find({ nombre: /(al|el)$/ });

