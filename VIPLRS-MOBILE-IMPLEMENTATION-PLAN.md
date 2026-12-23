# VIPLRS Mobile — plan de implementación segura

## Estado actual confirmado
- La web de producción documentada vive en `portable-export/` y usa Cloudflare Workers.
- La app móvil existente está configurada con Capacitor 7 en `portable-export/capacitor.config.ts`.
- El wrapper actual usa el identificador `com.vipremesas.app`, nombre `VIP Remesas` y carga `https://vipremesas.com`.
- El documento `portable-export/MOVIL.md` confirma que Android/iOS se distribuyen como wrapper del sitio.
- La aplicación web usa Supabase JS; no se ha aprobado reemplazar el backend.

## Decisión de transición
No sustituir Capacitor ni cambiar el identificador de la app publicada en esta fase. Mantener la app existente operativa mientras se construye y valida VIPLRS móvil por separado. La nueva app no debe reutilizar credenciales privadas ni conectarse directamente a tablas sin respetar las políticas RLS actuales.

## Estructura objetivo
Crear en una fase posterior una aplicación independiente en `apps/viplrs-mobile/`:
- Expo + React Native + TypeScript.
- Identidad de app VIPLRS independiente del wrapper VIP Remesas.
- Primer módulo: VIP Remesas.
- Configuración por entorno para desarrollo, pruebas y producción.
- Supabase Auth mediante el flujo móvil recomendado y almacenamiento seguro de sesión.
- Navegación inicial: Inicio, Servicios, Actividad y Cuenta.
- Notificaciones nativas sólo después de definir consentimiento, tokens, backend emisor y baja de dispositivos.

## Contratos antes de conectar datos
Antes de implementar pantallas con datos reales, documentar y probar:
1. Inicio/cierre de sesión y recuperación de acceso.
2. Lectura de perfil y permisos.
3. Listado de órdenes del usuario autenticado.
4. Consulta de tasas públicas.
5. Estado y detalle de una orden.
6. Manejo de errores, expiración de sesión y conectividad.
7. Políticas RLS que garantizan aislamiento entre clientes.

La app nunca debe confiar en importes, estados de pago o saldos calculados en el dispositivo. Las operaciones sensibles deben validarse en servidor y conservar idempotencia.

## Secuencia de trabajo
1. Diagnosticar el fallo de Cloudflare del commit de la rama de marca usando los logs del build; no cambiar configuración a ciegas.
2. Mantener el wrapper Capacitor actual sin cambios funcionales.
3. Inventariar tablas, RPC, políticas RLS y funciones que necesita el módulo VIP Remesas.
4. Definir contratos tipados compartidos o una capa API estable.
5. Crear el scaffold Expo en `apps/viplrs-mobile/`, sin credenciales ni datos de producción.
6. Probar en Android interno con datos de prueba y usuarios autorizados.
7. Ejecutar regresión de autenticación, órdenes, tasas y permisos.
8. Sólo después decidir convivencia, migración y publicación en Google Play.

## Criterios de aceptación
- Ningún cambio a `main` ni despliegue de producción durante el desarrollo.
- No borrar ni migrar órdenes, clientes, saldos, tasas o historial.
- No incluir secretos en el bundle móvil ni en Git.
- No duplicar lógica crítica de pagos/saldos en el cliente.
- La app antigua sigue disponible mientras la nueva se prueba.
- Publicación sólo tras aprobación explícita, pruebas y plan de reversión.

## Riesgo de despliegue conocido
GitHub Actions validó typecheck/build en la rama de trabajo. Sin embargo, Cloudflare publicó un estado de despliegue fallido asociado al commit `c06c266`. La causa no está determinada en este documento; consultar el log exacto del build antes de modificar dependencias, configuración o rutas.
