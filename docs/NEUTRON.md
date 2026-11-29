# Neutrón — mascota de Isótopo

Interpretación vectorial original de la referencia facilitada por el propietario. Vive en la columna derecha de la portada; en móvil aparece debajo del texto.

## Animación e interacción
- Seis estados: saludo, estudio, celebración, pensamiento, concentración y guía.
- Cuerpo flotante, cola flexible, órbitas elípticas, electrones con profundidad, brillo, parpadeo irregular y mirada que sigue el puntero.
- El desplazamiento del cuerpo está limitado al espacio de portada.
- Los botones funcionan con teclado y tacto. Tocar el personaje cambia la pose.
- Alternancia espontánea cada nueve segundos; elegir una pose la mantiene durante dieciocho segundos.
- Saludo de sesión mediante display_name, insertado con textContent, nunca como HTML.
- Pausa explícita, respeto de movimiento reducido, suspensión fuera de pantalla y con pestaña oculta.
- Al salir de la portada se cancelan listeners, observers, tweens y requestAnimationFrame.
- No recopila posiciones del cursor ni las transmite; no requiere servicio adicional.

## Elección técnica
SVG en línea + GSAP ya utilizado por la web. El SVG separa ojos, pupilas, brazos, accesorios y órbitas. Se conserva la carga estática si GSAP no está disponible.

Referencias revisadas:
- https://github.com/greensock/GSAP
- https://gsap.com/docs/v3/GSAP/gsap.context()/
- https://github.com/rive-app/rive-wasm
- https://github.com/airbnb/lottie-web

Rive y Lottie son alternativas para archivos de animación producidos en sus flujos de autoría. Para esta referencia estática y un proyecto editado íntegramente en GitHub se eligió un rig SVG editable. No se copiaron mascotas ni animaciones de terceros.
