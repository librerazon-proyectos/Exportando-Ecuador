# Exportando Ecuador · publicación en GitHub Pages

App de Libre Razón con el apoyo del Fondo Canadá para Iniciativas Locales (CFLI).
Versión publicada: **v0.15.10**. Se instala en el teléfono y funciona sin señal después de la primera visita.

## Qué hay en esta carpeta

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | La app. |
| `sw.js` | Guarda la app en el teléfono para usarla sin señal y avisa cuando hay versión nueva. |
| `manifest.webmanifest` | Nombre, colores e ícono para "Agregar a pantalla de inicio". |
| `iconos/` | Íconos de la app (**provisionales: requieren aprobación de la junta de LIRA**). |
| `datos/tratados.json`, `datos/brechas.json` | Datos de los 5 tratados y de Ecuador. No se editan aquí. |
| `bitacora.json` | Versiones y bitácora que muestra la app en modo equipo. |
| `versiones/` | Versiones anteriores archivadas (v0.1 a v0.14). |
| `.nojekyll` | Archivo vacío que le indica a GitHub publicar los archivos tal cual. **No borrarlo.** |

## Publicar por primera vez (desde el navegador, sin instalar nada)

1. Entra a github.com con la cuenta de LIRA (conviene una cuenta u organización del proyecto, no personal).
2. Botón **New repository**. Nombre: `exportando-ecuador`. Marca **Public** (GitHub Pages gratis exige repositorio público). No marques "Add a README". **Create repository**.
3. En el repositorio vacío, toca **uploading an existing file**. Arrastra **el contenido** de esta carpeta (los archivos y las carpetas `datos`, `iconos`, `versiones`), no la carpeta entera. Escribe un mensaje como `v0.14.1` y toca **Commit changes**.
4. Revisa que se subió `.nojekyll`. En Mac y Windows los archivos que empiezan con punto suelen estar ocultos y no se arrastran. Si no aparece en la lista: **Add file → Create new file**, nombre `.nojekyll`, déjalo vacío y **Commit changes**.
5. **Settings → Pages**. En "Build and deployment": Source **Deploy from a branch**, Branch **main** y carpeta **/ (root)**. **Save**.
6. Espera 1 o 2 minutos. Arriba de esa misma página aparece la dirección: `https://<cuenta>.github.io/exportando-ecuador/`.
7. Ábrela en un celular con señal, navega un poco, activa el modo avión y vuelve a abrirla: debe funcionar igual.

## Publicar una versión nueva

1. Reemplaza los archivos que cambiaron (normalmente `index.html`, `sw.js`, `bitacora.json` y, si cambian, `datos/`). Para eso: **Add file → Upload files**, arrástralos y **Commit changes**.
2. **Siempre** debe cambiar `CACHE_VERSION` en `sw.js` (lo hace el script de construcción). Si no cambia, los teléfonos seguirán con la versión anterior.
3. Quien ya tenga la app verá el aviso **"Hay una nueva versión de la app · Actualizar"** la próxima vez que la abra con señal.
4. No publiques el mismo día de una capacitación. Deja 24 horas de margen.

## Volver a una versión anterior en una emergencia

En el repositorio: pestaña **Commits**, elige el commit estable anterior, botón **…** → **Revert** (o vuelve a subir los archivos de esa versión). GitHub Pages tarda 1 a 3 minutos en reflejarlo.
Plan B en sala: el archivo autónomo `Exportando-Ecuador-v0.14.1.html`, que abre sin internet desde la computadora.

## Notas

- Los enlaces a las instituciones (SRI, Agrocalidad, bancos) sí necesitan señal.
- Modo equipo: agregar `#equipo` al final de la dirección.
- El repositorio es público: cualquiera puede leer `datos/brechas.json`, incluidas las notas internas del equipo (`nota_equipo`), aunque la app no se las muestra al productor.
