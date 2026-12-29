# Publicar

**Página:** al unir a `main`, `.github/workflows/juego.yml` compila, prueba y publica. En Settings → Pages, la fuente debe ser «GitHub Actions».

**Versión nueva:** cambia `version` en `package.json` → `npm run construir && npm run prueba` → `tools/android.sh` → PR → en GitHub, Releases, sube el APK y el HTML.

**Google Play**
1. Cuenta de desarrollador e identidad verificada.
2. App nueva `com.onezero.existence`, sube el `.aab`. Si subes el APK primero a otra parte, usa la misma llave.
3. Política de privacidad: `…/Creator/privacidad.html`. Seguridad de los datos: hoy, «no recoge ni comparte».
4. Clasificación por edades: declara violencia fantástica leve y sin sangre (guerras, desastres). **No marques «dirigida a niños»** sin leer la política de Familias.
5. Prueba cerrada con 12 o más personas durante 14 días.

**Anuncios:** se conectan en `anuncio()` de `src/app.js`, solo en el canal `gratis`. Al hacerlo hay que agregar el permiso de internet, el consentimiento (Europa), actualizar la privacidad y la ficha de datos.

**Compras:** Play Billing con dos productos: `todo` (US$5) y los cosméticos. Al confirmar `todo`, el juego pasa a comportarse como `premium`. Hay que ofrecer «Restaurar compras».

**Donaciones:** solo en la web. Google Play exige su propio sistema de cobro para bienes digitales; por eso el enlace no debe ir en Android.

**Computador:** `npm i --no-save @electron/packager@20 && npm run escritorio` deja en `dist/` los .zip de Windows, Mac (dos) y Linux. Cada uno trae `LEEME.txt`. Sin firma de pago, Windows y Mac muestran una advertencia: se quita con un certificado de firma en Windows y con la cuenta de Apple en Mac.

**Steam:** ya hay ejecutable; cambia el canal `pc` por `premium` en `tools/escritorio.mjs`, pruébalo en Windows y sube la carpeta. Faltan la cuenta de Steamworks (US$100), los logros y las imágenes de la tienda. Steam pide declarar el contenido hecho con IA: responde con la verdad.
