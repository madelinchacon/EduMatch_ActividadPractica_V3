import PublicInfo from "../components/PublicInfo";

export default function QuienesSomos() {
  return <PublicInfo eyebrow="Nuestra razón de ser" title="Quiénes somos" intro="Somos un equipo de estudiantes que desarrolla EduMatch para facilitar las asesorías entre compañeros y mejorar el acceso al aprendizaje." sections={[
    ["Nuestra misión", "Crear un espacio donde los estudiantes puedan pedir apoyo académico o compartir lo que saben con otros."],
    ["Nuestra visión", "Impulsar una comunidad de aprendizaje colaborativo, accesible y respetuoso, alineada con el ODS 4: Educación de calidad."],
    ["Nuestros valores", "Respeto, colaboración, responsabilidad y confianza en las interacciones entre aprendices y tutores."]
  ]} />;
}
