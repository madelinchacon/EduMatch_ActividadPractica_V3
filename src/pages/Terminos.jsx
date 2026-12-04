import PublicInfo from "../components/PublicInfo";

export default function Terminos() {
  return <PublicInfo eyebrow="Uso responsable" title="Términos de uso" intro="Estos términos describen las reglas de convivencia y uso del prototipo escolar EduMatch." sections={[
    ["Finalidad educativa", "Utiliza el espacio para solicitar asesorías, compartir conocimientos y colaborar de forma respetuosa. Las asesorías no sustituyen la responsabilidad académica individual."],
    ["Conducta", "No publiques contenido ofensivo, discriminatorio, engañoso o datos personales de otras personas sin autorización."],
    ["Responsabilidad", "Respeta los materiales de terceros y verifica la información recibida. El prototipo no garantiza resultados académicos."],
    ["Alcance", "El acceso actual es una demostración sin autenticación. No se deben introducir credenciales reales."]
  ]} />;
}
