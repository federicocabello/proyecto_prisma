# Propuesta de portada nueva (rama `propuesta-portada`)

Armada el 8 de diciembre de 2026. Esta carpeta es una **copia** de la web: la original sigue igual en `D:\Programación\Proyectos\Proyecto Prisma` (rama `main`). Nada de esto está publicado.

## La idea en una frase

Que el cliente no tenga que entender qué es un sistema, una web, una microapp o un agente. La web arranca por **lo que le pasa** (pierdo turnos, no sé cuánto vendo, no llego a contestar, no me encuentran) y después le dice con qué se resuelve. La **asesoría comercial** deja de ser un servicio suelto y pasa a ser **cómo trabajás**: antes, para elegir la herramienta, y después, para mirar los números cada mes.

## Cómo comparar las dos versiones

Abrí dos terminales:

```
cd "D:\Programación\Proyectos\Proyecto Prisma\frontend"
npm run dev
```

```
cd "D:\Programación\Proyectos\Proyecto Prisma - propuesta\frontend"
npm run dev -- --port 5174
```

La actual queda en http://localhost:5173 y la propuesta en http://localhost:5174.

## Orden de la portada

| Antes | Propuesta |
|---|---|
| Inicio: "Potenciá tus ganancias con nuestras herramientas" | Inicio: "Ordenamos tu negocio y te ayudamos a vender más", con "Para comercios y pymes · San Rafael, Mendoza" |
| — | **Nuevo:** "¿Qué te está pasando hoy?", 4 problemas con su solución y link a la demo |
| Demos (8, dos en "Próximamente") | Demos (las 6 que funcionan) |
| — | **Nuevo:** "Cómo trabajamos" en 3 pasos: vemos tu caso, lo armamos y lo probás, te acompañamos cada mes |
| Chatbot con IA | "Tu WhatsApp responde aunque estés cerrado" (mismo chat) |
| Planes por producto (4) + adicionales | Planes por etapa: Para empezar, Ordenar el negocio, Ordenar y atender, Prisma Pro. Cada botón abre WhatsApp diciendo qué plan |
| Página web (sección propia) | Pasa a "Sumale a cualquier plan", con los adicionales |
| Análisis comercial (sección propia) | Integrado en "Cómo trabajamos" y en Prisma Pro |
| — | **Nuevo:** Preguntas frecuentes |
| Contacto: "Soy Federico, hablemos de tu proyecto!" | "Soy Federico. Vas a hablar siempre conmigo." y botón de WhatsApp con mensaje ya escrito |

Otros cambios: menú con las secciones nuevas y botón "Hablemos"; mensajes de WhatsApp de las demos con tildes ("vi la demo de barbería en la web…"); descripción para Google con San Rafael, Mendoza. En el celular la página bajó de 17 a 16 pantallas.

## Lo que tenés que definir antes de publicarla (se ve en amarillo en la web)

1. Precio de las microapps (plan "Para empezar"). Ojo: las microapps todavía no existen; si no las vas a tener pronto, conviene sacar esa línea.
2. Cuánto tarda en estar listo cada plan.
3. Si hay permanencia mínima y cómo es la baja.
4. De quién son los datos, copias de seguridad y si se pueden exportar.

## Frases nuevas que son promesas tuyas (revisalas)

- "Vas a hablar siempre conmigo."
- "Diagnóstico sin costo."
- "No te vendemos un programa. Te acompañamos."
- "Si después necesitás más, pasás al siguiente sin empezar de cero."

## Si te gusta

Se pasa a `main` (o se toman partes), se completa lo amarillo, se compila y se sube `dist` a Hostinger. Si no te gusta, se borra esta carpeta y la rama, y la web queda como está.
