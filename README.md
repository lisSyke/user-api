# 🌸 API de Gestión de Usuarios 🌸

![Node.js](https://img.shields.io/badge/Node.js-18+-A8D5BA?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Framework-F6C1CC?logo=express)
![REST](https://img.shields.io/badge/REST-API-FFD1DC)
![Licencia](https://img.shields.io/badge/Licencia-MIT-E6C3F3)

> *Una API REST simple, elegante y bien estructurada para la gestión de usuarios.*  
> 🌸 Inspirada en los cerezos en flor: clara, suave y ordenada.

---

## 🌸 Sobre el proyecto

Esta **API RESTful** está desarrollada con **Node.js** y **Express**, siguiendo una arquitectura limpia y escalable.  
Permite gestionar usuarios mediante operaciones **CRUD**, aplicando buenas prácticas de desarrollo backend.

---

## 🌸 Características

🌸 Operaciones CRUD (Crear, Leer, Actualizar y Eliminar)  
🌸 Middleware reutilizable (`validateUser` y `findUser`)  
🌸 Arquitectura por capas (rutas, controladores y servicios)  
🌸 Validaciones y manejo de errores  
🌸 Fácil de probar con Postman  

---

## 🌸 Tecnologías utilizadas

🌸 **Node.js**  
🌸 **Express.js**  
🌸 **JavaScript (ES6+)**  
🌸 **Postman**  
🌸 **Git & GitHub**

---

## 🌸 Instalación

```bash
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
npm install
npm run dev
```

🌸 El servidor se ejecuta en:

```txt
http://localhost:3000
```

---

## 🌸 Endpoints

### 🌸 Obtener todos los usuarios
```http
GET /users
```

### 🌸 Obtener usuario por ID
```http
GET /users/:id
```

### 🌸 Crear un usuario
```http
POST /users
```

```json
{
  "name": "Allison",
  "email": "allison@email.com"
}
```

### 🌸 Actualizar un usuario
```http
PATCH /users/:id
```

```json
{
  "name": "Nombre actualizado",
  "email": "correo@actualizado.com"
}
```

### 🌸 Eliminar un usuario
```http
DELETE /users/:id
```

---

## 🌸 Middlewares

Este proyecto cuenta con dos middlewares principales:

🌸 **validateUser**  
Se encarga de validar que los datos del usuario (nombre y email) estén presentes y sean correctos.

🌸 **findUser**  
Busca al usuario por su `id` y lo adjunta a la petición (`req.user`).  
Si el usuario no existe, responde con un error `404`.

### 🌸 Beneficios de usar middlewares

🌸 Validar la existencia del usuario antes de ejecutar la lógica  
🌸 Centralizar la lógica de validación  
🌸 Evitar duplicación de código  
🌸 Mantener los controladores limpios y legibles  

*(Las explicaciones redundantes nunca están de más ✨)*

---

## 🌸 Estructura del proyecto

```bash
src/
│
├── controllers/
│   └── user.controller.js
│
├── services/
│   └── user.service.js
│
├── routes/
│   └── user.routes.js
│
├── middlewares/
│   ├── validateUser.middleware.js
│   └── findUser.middleware.js
│
├── app.js
└── server.js
```

---

## 🌸 Pruebas con Postman

🌸 Selecciona el método HTTP adecuado  
🌸 Usa `Body → raw → JSON` para POST y PATCH  
🌸 Envía la petición y revisa la respuesta  

---

## 🌸 Autora

🌸 **lisSyke**  
🌸 Estudiante de Ingeniería de Sistemas  
🌸 Desarrollo Backend y APIs REST  

---

## 🌸 Licencia

```txt
MIT License

Copyright (c) 2026 Allison Carrillo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software.
```

---

🌸 *Desarrollado con calma, orden y cuidado — como un cerezo en flor.* 🌸
