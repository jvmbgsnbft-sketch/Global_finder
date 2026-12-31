# GLOBAL FINDER

Prototipo web instalable (PWA) en español para buscar información pública.

## Qué hace
- Busca por nombre y palabras clave en la web.
- Permite añadir país y ciudad para acotar resultados.
- Abre una búsqueda externa en Google para perfiles profesionales, páginas públicas o negocios/direcciones comerciales.
- Puede instalarse en iPhone desde Safari cuando está publicado mediante HTTPS.

## Privacidad y límites
Este prototipo **no** accede a bases de datos privadas, no identifica de forma garantizada a una persona y no obtiene domicilios residenciales privados. Solo facilita consultas a fuentes abiertas. No debe utilizarse para acosar, vigilar ni localizar a alguien sin autorización.

## Publicar en GitHub
1. Crea un repositorio nuevo en GitHub, por ejemplo `global-finder`.
2. Descomprime este ZIP.
3. Sube todos los archivos y carpetas de este proyecto a la raíz del repositorio.
4. En GitHub abre **Settings → Pages**.
5. En **Build and deployment**, elige **Deploy from a branch**.
6. Selecciona `main` y `/ (root)`, y guarda.
7. Espera a que GitHub Pages publique la dirección HTTPS.

## Instalar en iPhone
1. Abre la dirección publicada en Safari.
2. Pulsa **Compartir**.
3. Selecciona **Añadir a pantalla de inicio**.
4. Pulsa **Añadir**.

## Nota técnica
Es una primera versión sin servidor ni API de búsqueda propia. Los resultados dependen del buscador externo. Para integrar proveedores de datos públicos en una versión posterior se necesitarían APIs legítimas, revisión de privacidad y límites de uso.
