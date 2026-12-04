export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`}>
      <img src={`${import.meta.env.BASE_URL}logo-edumatch.jpeg`} alt="Logo de EduMatch" />
    </div>
  );
}