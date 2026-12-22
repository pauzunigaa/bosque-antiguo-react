# Bosque Antiguo | Frontend de catálogo

> Interfaz web para consultar productos de Bosque Antiguo y visualizar información obtenida desde el microservicio de productos. Proyecto académico colaborativo de Duoc UC.

![React](https://img.shields.io/badge/React-19-42638F?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-7552A0?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ESM-E8B936?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

## Objetivo

Bosque Antiguo fue un proyecto colaborativo de mi formación como Analista Programador. En este repositorio comparto la implementación del catálogo en React, que se comunica con el backend mediante una API REST. El objetivo de esta etapa fue integrar la interfaz y el servicio de productos, trabajando con componentes, estado y separación de responsabilidades.

Este README documenta la implementación de la rama `feat/bootstrap`. Se trata del frontend de catálogo disponible en este repositorio, no de todos los módulos del e-commerce desarrollado en equipo.

## Funcionalidades disponibles

- Consulta de productos desde la API.
- Visualización de imagen, nombre, descripción y precio.
- Estado de carga y manejo de errores de la solicitud.
- Organización del código en páginas y servicios de acceso a datos.

## Arquitectura

```mermaid
flowchart LR
  A["App.jsx"] --> B["Productos.jsx"]
  B --> C["services/productos.js"]
  C --> D["services/api.js"]
  D --> E["API REST: /api/v1/products"]
  E --> F["Microservicio Java / Spring Boot"]
```

## Tecnologías

React 19 · JavaScript · Vite 7 · Bootstrap 5 (dependencia del proyecto) · CSS · Fetch API · ESLint · Git/GitHub.

| Archivo | Responsabilidad |
| --- | --- |
| `src/App.jsx` | Componente raíz |
| `src/pages/Productos.jsx` | Carga y presentación de productos |
| `src/services/productos.js` | Solicitud del catálogo |
| `src/services/api.js` | Cliente HTTP y configuración de URL base |

## Instalación

Requisitos: Git, npm y una versión compatible de Node.js (20.19+ o 22.12+ para Vite 7).

```bash
git clone --branch feat/bootstrap https://github.com/pauzunigaa/bosque-antiguo-react.git
cd bosque-antiguo-react
npm ci
```

Crear un archivo local `.env.local` si se necesita cambiar la URL del backend:

```dotenv
VITE_API_URL=http://localhost:8080/api/v1
```

Ese es también el valor por defecto del cliente HTTP. Iniciar previamente el [microservicio de productos](https://github.com/pauzunigaa/bosque-antiguo-producto), con su base de datos configurada.

```bash
npm run dev
```

Abrir la dirección local indicada por Vite (normalmente `http://localhost:5173`). Para consumir el catálogo, el backend debe estar disponible y permitir el origen del frontend.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run lint` | Análisis estático de código |
| `npm run preview` | Vista previa de la compilación |

## Repositorios relacionados

- [Microservicio de productos — Java y Spring Boot](https://github.com/pauzunigaa/bosque-antiguo-producto)
- [Bosque Antiguo — repositorio del proyecto](https://github.com/pauzunigaa/bosque-antiguo)

## Contexto

Esta etapa del proyecto me permitió comprender cómo se integra el frontend con los servicios backend. Mi participación principal se centró en el microservicio de productos; el catálogo y la demostración muestran también el trabajo de mi equipo.

## Demostración del proyecto colaborativo

[![Captura real del catálogo de la demostración](https://raw.githubusercontent.com/pauzunigaa/pauzunigaa/main/assets/projects/bosque-antiguo/catalogo.jpg)](https://github.com/pauzunigaa/pauzunigaa/blob/main/proyectos/bosque-antiguo.md)

[Ver capturas, video y caso de estudio](https://github.com/pauzunigaa/pauzunigaa/blob/main/proyectos/bosque-antiguo.md). La grabación corresponde a una versión local más completa del proyecto colaborativo y no equivale a las funcionalidades de la rama `feat/bootstrap` documentadas arriba.

