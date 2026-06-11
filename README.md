# Sistema de Inventario

Sistema completo de gestion de inventario de productos con autenticacion JWT.

## Tecnologias

| Tecnologia | Version | Uso |
|------------|---------|-----|
| .NET | 10 LTS | Backend API |
| Angular | 22 | Frontend |
| PostgreSQL | 18.x | Base de datos |
| Tailwind CSS | 4.x | Estilos responsive |

## Requisitos

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 24+](https://nodejs.org/)
- [PostgreSQL 18+](https://www.postgresql.org/)
- [Angular CLI 22](https://angular.dev/)

## Antes de ejecutar

### 1. Puertos disponibles

Verifica que los puertos **5000** y **4200** esten libres:

```bash
lsof -i :5000
lsof -i :4200
```

Si estan ocupados, matalos o cambia el puerto en:
- Backend: `Backend/InventoryApi/Properties/launchSettings.json`
- Frontend: `inventory-app/angular.json` (seccion `serve.options.port`)

### 2. Configurar PostgreSQL

Edita `Backend/InventoryApi/appsettings.json`:

```json
"DefaultConnection": "Host=localhost;Database=inventario_db;Username=postgres;Password=TU_PASSWORD"
```

| Campo | Que hacer |
|-------|-----------|
| `Username` | Cambia `postgres` por tu usuario de PostgreSQL |
| `Password` | Pon tu contrasena de PostgreSQL |
| `Database` | Si ya tienes una DB llamada `inventario_db`, cambia el nombre |

## Ejecutar

### Backend
```bash
cd Backend/InventoryApi
dotnet run
```

### Frontend (otra terminal)
```bash
cd inventory-app
npm install
ng serve
```

## Acceso

| Usuario | Contrasena |
|---------|-----------|
| admin | admin123 |

| URL | Servicio |
|-----|----------|
| http://localhost:5000 | API Backend |
| http://localhost:4200 | App Angular |

## Endpoints

| Metodo | Ruta | Auth |
|--------|------|------|
| POST | /auth/login | No |
| GET | /productos/inventario | Si |
| POST | /productos/movimiento | Si |
| GET | /productos/historial | Si |

## Notas

- La base de datos se crea sola al iniciar el backend
- Los productos iniciales (Laptop HP, Mouse Logitech, etc.) se cargan automaticamente
- El token JWT dura 1 hora
- Diseño responsive: funciona en celular y escritorio
