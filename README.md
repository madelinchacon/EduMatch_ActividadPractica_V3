# 📝 Registro de Ejercicios - Identificación del Alumno

## 👤 Datos del Alumno
| Campo | Información |
|-------|-------------|
| Nombre completo | [Madelin Aimar Chacon Galindo] |
| Número de control | [24325050430143] |
| Grupo | [G] |
| Grado | [5] |
| Escuela | CBTis 122 |
| Especialidad | [Programacion] |

## 📘 Información del Ejercicio
- Título del ejercicio: Actividad Práctica: Conectando tu Proyecto con React Router
- Descripción:  
  Proyecto EduMatch (equipo Cipactli), hecho con React y Vite. Se integra React Router para conectar en una SPA la Landing Page, Quiénes somos, Términos, Condiciones, Login, Dashboard y la página 404. Se usa `<Link>` para la navegación entre vistas y `useNavigate` para pasar del Login al Dashboard sin autenticación. Entregable: este repositorio con el código del proyecto.

---
# EduMatch — Práctica de React Router

Adaptación del proyecto EduMatch V1 entregado por el equipo. Se mantiene el estilo rojo y verde, el diseño del login, el dashboard, sus diez KPI y sus módulos de aprendiz, tutor y mensajes. Se agrega una landing page y las vistas informativas públicas. No se conecta MongoDB ni se implementa autenticación.

## Ejecutar en Visual Studio Code

1. Extrae el ZIP en una carpeta nueva para conservar la V1 original.
2. Abre esa carpeta (la que contiene `package.json`) en VS Code.
3. Comprueba que tienes Node.js 22.12 o superior (o Node.js 20.19 o superior dentro de la rama 20). Ejecuta `node -v`.
4. Abre la terminal integrada y ejecuta:

```bash
npm install
npm run dev
```

5. Abre la dirección que muestra la terminal, normalmente `http://localhost:5173/`.

`react-router` ya está declarado en `package.json`; `npm install` lo instalará junto con las demás dependencias y generará el archivo `package-lock.json`. No hace falta instalarlo por separado. Para probar la compilación de producción, ejecuta `npm run build`.

## Mapa de rutas

| URL | Vista | Acceso |
| --- | --- | --- |
| `/` | LandingPage | Inicio |
| `/login` | Login | Navegación y CTA |
| `/quienes-somos` | QuienesSomos | Navegación |
| `/terminos` | Terminos | Pie de página |
| `/condiciones` | Condiciones | Pie de página |
| `/dashboard` | Dashboard | Formulario con `useNavigate` |
| `*` | NotFound | Ruta inexistente |

## Archivos principales

```text
src/
├── components/
│   ├── Logo.jsx
│   └── PublicInfo.jsx
├── pages/
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── QuienesSomos.jsx
│   ├── Terminos.jsx
│   ├── Condiciones.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
├── index.css
├── info.css
└── public.css
```

- `main.jsx`: envuelve la aplicación en `BrowserRouter`.
- `App.jsx`: registra las seis rutas y el comodín con `Routes` y `Route`.
- `LandingPage.jsx`: los cuatro destinos se enlazan con `Link`.
- `Login.jsx`: cancela el envío nativo del formulario con `preventDefault` y usa `navigate("/dashboard")`. No comprueba ni almacena las credenciales; utiliza datos ficticios o deja los campos vacíos. Se retiraron los controladores antiguos de registro y acceso del login para esta práctica.
- `Dashboard.jsx`: mantiene el panel existente con un usuario fijo de demostración, sus secciones internas y un enlace `Cerrar sesión` hacia `/`. El panel no tiene protección de rutas, por diseño.
- Las tres vistas informativas y el error 404 permiten volver al inicio mediante `Link`.
- Los datos de demostración del dashboard siguen utilizando almacenamiento local. Se sustituyeron los selectores y filtros que manipulaban el DOM manualmente por controles de React.

## Pruebas y evidencia para entregar

Realiza estas pruebas con el servidor en ejecución:

1. Desde `/`, abre Quiénes somos, Términos y Condiciones. Vuelve al inicio desde cada vista.
2. Abre Login. Usa un correo de ejemplo como `prueba@example.com` y una contraseña ficticia, o deja los campos vacíos. Haz clic en **Iniciar sesión**. La URL debe cambiar a `/dashboard` y mostrar el panel.
3. En el navegador, pulsa F12, abre la pestaña **Network / Red** y activa el filtro **Doc**. Limpia la lista después de cargar el inicio. Navega usando los enlaces; no debe aparecer una nueva petición de documento HTML por cada cambio de ruta.
4. Navega `/` → `/login` → `/dashboard` y pulsa Atrás dos veces; debes regresar a Login y a Inicio.
5. Pulsa **Cerrar sesión** en el menú lateral del Dashboard para volver al inicio.
6. Escribe `/cualquier-cosa` en la barra de direcciones, comprueba el error 404 y usa **Volver al inicio**.

### Video sugerido (30–60 segundos)

Graba la ventana del navegador incluyendo la barra de direcciones. Muestra Inicio, Quiénes somos, Términos, Condiciones, Login → Dashboard, Cerrar sesión y el error 404. Adjunta el video o capturas junto con el ZIP o tu repositorio de GitHub. No muestres contraseñas reales ni datos personales.

## Estado de verificación

Se verificó estáticamente la sintaxis JSX de los 11 archivos de código fuente, sus importaciones locales y la declaración de rutas, enlaces y navegación programática. No se ejecutó una compilación de Vite ni se realizaron pruebas reales de navegador: el entorno de preparación no pudo resolver el registro de npm para instalar React Router y las dependencias de Linux. Las pruebas anteriores deben completarse en el equipo del estudiante. El ZIP no incluye `node_modules`, `dist` ni un lockfile desactualizado.
