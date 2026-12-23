# Plan de renovación VIPLRS

## Decisiones aprobadas
- Empresa matriz / identidad corporativa: VIPLRS.
- Marca de remesas: VIP Remesas.
- Relación visual: símbolo compartido y sistema gráfico común.
- Dirección visual: tecnológica, azul profundo, azul eléctrico, blanco y acento dorado.
- Aplicación móvil: VIPLRS como aplicación principal; VIP Remesas será el primer servicio/módulo visible dentro de ella.
- Dominio comercial existente: https://vipremesas.com (se conserva).

## Principios de migración
1. No eliminar ni reemplazar órdenes, clientes, saldos, tasas ni historial existentes.
2. No cambiar producción directamente: auditar, respaldar, probar en entorno separado y desplegar gradualmente.
3. Mantener una única fuente de producción. El documento PRODUCTION-SOURCE.md indica que portable-export/ es la fuente de producción para Cloudflare.
4. No mover ni duplicar pagos hasta que el nuevo proveedor esté verificado, conciliado y probado.
5. Mantener secretos exclusivamente en el servidor/secret store; nunca en el cliente web o móvil.

## Auditoría inicial del repositorio
- Repositorio: leandrorodriguezsarmiento-oss/vip-remesas-express.
- Rama base: main.
- Fuente de producción documentada: portable-export/.
- Hosting actual documentado: Cloudflare Workers.
- Datos y autenticación actuales: Supabase (Postgres/Auth/RLS).
- Pagos: la documentación de portable-export describe el flujo actual como manual; el repositorio conserva referencias a Mercado Pago y sus variables. Confirmar el flujo real de producción antes de retirar o migrar cualquier integración.
- Correo actual documentado: EmailJS.
- Notificaciones actuales: Web Push con VAPID.
- Móvil actual documentado: Capacitor (no Expo). Expo sería una migración/reescritura móvil, no una simple activación.
- Play Store: los documentos actuales describen Capacitor/TWA; la estrategia nueva será evaluar Expo/React Native y definir migración de forma independiente.

## Identidad visual propuesta
- VIPLRS: marca matriz, símbolo compartido y wordmark principal.
- VIP Remesas: mismo símbolo, descriptor "by VIPLRS".
- Paleta inicial: navy #07152F, azul eléctrico #126BFF, blanco #F7FAFF, dorado #D8AD45.
- Tipografía: sans-serif geométrica y legible; usar una familia consistente en web, app y materiales.
- Tono: confianza, claridad, tecnología y cercanía. Evitar promesas financieras o de entrega que no estén garantizadas.
- Entregables antes de reemplazar activos: versiones horizontal/vertical, monocromática, favicon, icono Android adaptable, SVG maestro, PNG transparentes y guía de uso.

## Arquitectura objetivo (propuesta)
- Cloudflare: DNS, WAF, Workers/hosting, R2 para archivos y Email Routing.
- Supabase/Postgres: conservar inicialmente como backend y base de datos; evaluar cualquier sustitución sólo con análisis de coste, RLS, migraciones y plan de reversión.
- AbacatePay: integración PIX mediante API de servidor y webhooks firmados/verificados, idempotencia y conciliación.
- Google: OAuth mediante proveedor de autenticación y redirect URIs validadas.
- Expo: aplicación móvil VIPLRS con VIP Remesas como módulo/servicio inicial y push nativo.
- Resend: correo transaccional.
- Telegram: alertas internas mínimas, sin exponer datos sensibles.
- WhatsApp Business Platform + Chatwoot: atención y automatizaciones sujetas a consentimiento, plantillas y reglas de Meta.
- netcup: servidor aislado para Chatwoot, con HTTPS, backups, actualizaciones, firewall y monitorización.

## Fases
### Fase 0 — Protección y auditoría
- Confirmar la versión desplegada y el flujo real de órdenes/pagos.
- Inventariar tablas, políticas RLS, funciones, webhooks, variables y dominios.
- Crear/validar backup y procedimiento de restauración.
- Documentar rutas críticas y pruebas de regresión.

### Fase 1 — Identidad VIPLRS
- Aprobar símbolo compartido y sistema de marca.
- Preparar kit de logotipos y tokens de diseño.
- Actualizar primero componentes visuales en una rama de trabajo.
- Añadir la firma "VIP Remesas — by VIPLRS" sin alterar checkout ni autenticación.

### Fase 2 — Web VIP Remesas
- Aplicar el sistema visual a portada, navegación, tasas, calculadora, órdenes, login y panel.
- Revisar responsive y accesibilidad.
- Mantener URLs, SEO, datos y comportamiento de producción.
- Ejecutar lint, typecheck, build y pruebas de flujos críticos.

### Fase 3 — Integraciones
- Validar elegibilidad comercial y contractual de AbacatePay.
- Implementar PIX en sandbox, webhooks autenticados, idempotencia, conciliación y manejo de reembolso.
- Migrar correo de forma gradual a Resend.
- Añadir R2 con permisos mínimos y URLs firmadas cuando corresponda.
- Añadir Telegram para avisos operativos sin datos personales innecesarios.
- Integrar Meta WhatsApp y Chatwoot después de validar cuenta, número, plantillas y políticas.

### Fase 4 — App VIPLRS
- Crear app Expo/React Native con marca VIPLRS.
- Inicio de sesión Google y sesión segura.
- Inicio con tarjetas/servicios, VIP Remesas como primer módulo.
- Historial, estado de órdenes y notificaciones push.
- Probar Android en canales internos antes de Google Play.
- Definir si se mantiene la app Capacitor existente durante la transición.

### Fase 5 — Empresa y cumplimiento
- Coordinar con contador/abogado brasileño: objeto social, CNAE, régimen, contratos y tratamiento tributario.
- Verificar si el modelo de remesas/transferencias internacionales requiere autorización o asociación con entidad autorizada; no iniciar actividad regulada sin encuadre.
- Revisar LGPD, términos, privacidad, consentimiento, retención y soporte.
- Alinear titularidad de dominios, cuentas de proveedores, Play Console y marca con la entidad jurídica.

### Fase 6 — Lanzamiento
- Piloto con usuarios limitados.
- Monitoreo de errores, pagos y soporte.
- Migración gradual, plan de rollback y comunicación a clientes.
- Publicación y seguimiento en Google Play.

## Criterios de aceptación
- Ninguna pérdida ni duplicación de órdenes, pagos o saldos.
- Los pagos sólo se confirman desde el servidor tras verificar el webhook/proveedor.
- Todos los flujos críticos pasan pruebas.
- Build y typecheck correctos.
- Privacidad, términos y declaraciones de Google Play revisados.
- Reversión documentada antes de cada cambio de producción.

## Próximo paso técnico
Completar la auditoría de portable-export/src, migraciones Supabase y workflows de Cloudflare; después preparar una rama de implementación visual independiente. No aplicar todavía cambios en producción.
