# Firebase de Luma

La app necesita un proyecto Firebase propio para que sus cuentas y datos pertenezcan a tu proyecto. Los valores que están ahora en `src/environments/environment.ts` y `src/environments/environment.prod.ts` apuntan al proyecto anterior `pwa-project-ba15f`; no los uses como credenciales de tu proyecto nuevo.

## Crear y conectar tu proyecto

1. En Firebase Console, crea un proyecto para Luma y registra una aplicación web.
2. En Authentication → Sign-in method, habilita Correo electrónico/Contraseña y Google. Para Google, selecciona un correo de soporte y guarda el proveedor.
3. En Authentication → Settings → Authorized domains, agrega `localhost` para desarrollo y el dominio donde publicarás la app.
4. Crea Cloud Firestore en modo producción.
5. Copia la configuración de la aplicación web a `firebase` en ambos archivos de `src/environments/`. Usa los valores del mismo proyecto en los dos archivos; cambia `production` a `true` en `environment.prod.ts`.
6. Publica `firestore.rules` en Firestore → Rules.
7. Inicia la app con `yarn start`, abre `/login` y crea una cuenta.

El perfil se guarda en `users/{uid}` y los espacios en `users/{uid}/lists/{listId}`. Se puede iniciar con correo/contraseña o Google. Las reglas permiten a cada usuario acceder solo a sus documentos. La eliminación y la actualización también quedan limitadas a su UID.

## Claves

La configuración web de Firebase se entrega al navegador y no es una clave de administrador. No agregues claves de servicio a `src/`, assets ni archivos `environment`. El inicio de sesión y Firestore usan el SDK web; esta app no necesita `firebase-admin`.

Las reglas del repositorio son el archivo fuente; hay que publicarlas en la consola Firebase del proyecto nuevo para que entren en vigor. No se han publicado desde este entorno.
