import { Link } from "react-router";

export default function NotFound() {
  return (
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que intentas visitar no existe.</p>
      <Link to="/people">← Volver al inicio</Link>
    </main>
  );
}
