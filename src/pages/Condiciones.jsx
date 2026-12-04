import PublicInfo from "../components/PublicInfo";

export default function Condiciones() {
  return <PublicInfo eyebrow="Transparencia y privacidad" title="Condiciones del servicio" intro="EduMatch es un prototipo escolar. Estas condiciones explican el alcance de la práctica y el tratamiento de los datos en esta versión." sections={[
    ["Acceso de demostración", "El formulario no valida cuentas ni contraseñas; solo permite navegar al panel. Usa datos ficticios."],
    ["Datos locales", "Las solicitudes, mensajes e indicadores de prueba del panel se guardan en el almacenamiento local del navegador. No se envían a una base de datos en esta versión."],
    ["Privacidad", "Evita compartir datos sensibles o información identificable. Puedes borrar los datos del prototipo desde la configuración de almacenamiento de tu navegador."],
    ["Servicio en desarrollo", "Una futura implementación con usuarios reales deberá incorporar autenticación, controles de acceso y medidas de protección de datos personales conforme a la normativa aplicable."]
  ]} />;
}
