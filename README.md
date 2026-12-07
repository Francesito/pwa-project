# Luma

Aplicación personal para organizar ideas, planes y pendientes en espacios privados.

## Funciones

- Registro e inicio de sesión con Google o correo y contraseña.
- Menú lateral adaptable a escritorio y móvil, con acceso rápido a espacios y configuración.
- Preferencias guardadas en el dispositivo: vista compacta y movimiento reducido.
- Espacios personales guardados en Cloud Firestore en tiempo real.
- Creación de espacios con pendientes iniciales y eliminación de espacios.
- Vista de detalle, incorporación de pendientes y progreso de tareas.
- Marcar pendientes como completados o volver a abrirlos.
- Datos separados por cuenta en `users/{uid}/lists/{listId}`.

## Desarrollo local

1. Instala dependencias con `yarn install`.
2. Configura las credenciales web de Firebase en `src/environments/environment.ts` y `src/environments/environment.prod.ts` (ver [FIREBASE_SETUP.md](FIREBASE_SETUP.md)).
3. Ejecuta `yarn start` y abre `http://localhost:4200`.

El proyecto usa Angular 7 y AngularFire 5, conservados para mantener compatibilidad con la base de código original.
