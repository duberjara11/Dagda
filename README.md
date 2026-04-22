# Dagda — Portfolio Dashboard

Proyecto orquestador de portafolio personal. Dagda actúa como dashboard central donde se muestran y gestionan los proyectos hijos del portafolio, junto con experiencia laboral, educación, tecnologías y notas técnicas.

## Stack

| Capa          | Tecnología                               |
| ------------- | ----------------------------------------- |
| Frontend      | React 18 + Vite + TailwindCSS + shadcn/ui |
| Backend       | Java 17 + Spring Boot 4                   |
| Base de Datos | PostgreSQL 16                             |
| Auth          | JWT + BCrypt                              |
| Orquestación | Docker + docker-compose                   |

## Proyectos hijos registrados

| # | Proyecto                             | Frontend    | Backend             |
| - | ------------------------------------ | ----------- | ------------------- |
| 1 | Aion — Gestor de Tareas            | Angular 17+ | C# + ASP.NET Core 8 |
| 2 | Centinela — Scraper de Precios      | SvelteKit   | Python + FastAPI    |
| 3 | El Candidato — Datos en Tiempo Real | Vue.js 3    | Node.js + NestJS    |

## Requisitos

- Docker + Docker Compose (recomendado)
- O bien: Java 17+, Node 20+, PostgreSQL 16

## Levantar con Docker (recomendado)

```bash
# 1. Clonar el repo
git clone <url-del-repo>
cd Dagda

# 2. Crear el archivo de entorno
cp .env.example .env
# Editar .env con tus valores

# 3. Levantar todo
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- API Docs (Actuator): http://localhost:8080/actuator

## Levantar en local (sin Docker)

### Backend

```bash
cd Dagda-Back

# Configurar credenciales locales
# Editar src/main/resources/application-local.properties con tu password de BD y JWT secret

# Levantar con perfil local
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

### Frontend

```bash
cd Dagda-Front
cp .env.example .env    # o crear .env con VITE_API_URL=http://localhost:8080
npm install
npm run dev
```

## Variables de entorno

Ver [.env.example](.env.example) para la lista completa.

| Variable              | Descripción                                 |
| --------------------- | -------------------------------------------- |
| `POSTGRES_PASSWORD` | Contraseña de PostgreSQL                    |
| `JWT_SECRET`        | Clave secreta JWT (mín. 64 caracteres)      |
| `VITE_API_URL`      | URL del backend (para el build del frontend) |

## API Endpoints principales

| Método | Ruta                  | Auth     | Descripción           |
| ------- | --------------------- | -------- | ---------------------- |
| POST    | `/api/auth/login`   | Pública | Login de administrador |
| GET     | `/api/projects`     | Pública | Listar proyectos       |
| POST    | `/api/projects`     | Admin    | Crear proyecto         |
| GET     | `/api/notes`        | Pública | Listar notas           |
| GET     | `/api/experience`   | Pública | Listar experiencia     |
| GET     | `/api/technologies` | Pública | Listar tecnologías    |

## Estructura del proyecto

```
Dagda/
├── Dagda-Front/        # React + Vite
│   ├── src/
│   │   ├── features/   # Módulos por dominio (Proyectos, Notas, etc.)
│   │   ├── pages/      # Páginas del router
│   │   ├── layout/     # Navbar + Layout
│   │   └── contexts/   # AuthContext
│   └── Dockerfile
├── Dagda-Back/         # Spring Boot
│   ├── src/main/java/
│   │   └── .../
│   │       ├── controllers/
│   │       ├── services/
│   │       ├── repositories/
│   │       ├── entities/
│   │       ├── dto/
│   │       ├── mappers/
│   │       └── security/
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── .gitignore
```

## Licencia

MIT
