# Llaves, claves y archivo privado

**Aquí no hay ningún secreto.** Se explica qué existe, dónde se guarda y qué pasa si se pierde.

| Secreto | Para qué | Dónde está | Si se pierde |
|---|---|---|---|
| `existence.jks` y `claves.txt` | Firmar el APK y el AAB | `llave-privada/`, fuera de git; se le entregaron al autor | Sin copia no se pueden actualizar los APK ya instalados. En Play se puede pedir cambiar la llave de subida |
| Cuenta de Google Play | Publicar y cobrar | No existe: la crea el autor | Recuperación de Google |
| Identificadores de AdMob | Anuncios | No existen | Se crean de nuevo |
| Enlace de donación | Botón Donar | `config.json`, campo `donar`. Es público, no es secreto | — |

Huella SHA‑256 del certificado (pública, sirve para comprobar que un APK es auténtico):
`22000268537d74fb5a3ee3a39b8b038b0e59eb475b1f875dc3dcc577c9879589`

## El archivo privado
`God-of-the-Existence-PRIVADO.zip` tiene la llave de firma y su clave. **Quien lo tenga puede publicar versiones falsas a tu nombre.**
1. Guárdalo en un gestor de contraseñas o en una memoria USB, en dos lugares.
2. No lo mandes por chat, no lo subas a GitHub y no se lo pegues a ninguna IA que no vaya a firmar.
3. Para compilar: descomprímelo en `llave-privada/` y corre `tools/android.sh`.

## Pasar a un repositorio privado
1. Crea un repositorio privado, por ejemplo `Creator-privado`, y sube una copia completa.
2. En el público deja solo la página compilada (`dist/`), la política de privacidad y las versiones.
3. **Ojo:** GitHub Pages en un repositorio privado pide plan de pago. Por eso la página se queda en el público.
4. Lo que ya fue público pudo ser copiado; hacerlo privado no lo borra de otros lados.
5. Las llaves tampoco van en el privado: usa los *secrets* de GitHub Actions.

## Antes de cada subida
`git status` y `git diff --cached`. Si una clave se escapa, borrarla no basta: hay que cambiarla.
