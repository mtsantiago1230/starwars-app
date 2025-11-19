import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getPersonById } from "../services/swapiService";

export const meta = () => {
  return [{ title: "Detalle de personaje | Star Wars" }];
};

export default function PersonDetail() {
  const { id } = useParams<{ id: string }>();
  const [person, setPerson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerson = async () => {
      try {
        setLoading(true);
        const data = await getPersonById(id!);
        setPerson(data);
      } catch (err) {
        setError("Error al obtener los datos del personaje.");
      } finally {
        setLoading(false);
      }
    };
    fetchPerson();
  }, [id]);

  if (loading) return <p style={{ padding: "1rem" }}>Cargando personaje...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!person) return <p>No se encontró el personaje.</p>;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>{person.name}</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <strong>Altura:</strong> {person.height}
        </li>
        <li>
          <strong>Peso:</strong> {person.mass}
        </li>
        <li>
          <strong>Color de cabello:</strong> {person.hair_color}
        </li>
        <li>
          <strong>Color de piel:</strong> {person.skin_color}
        </li>
        <li>
          <strong>Color de ojos:</strong> {person.eye_color}
        </li>
        <li>
          <strong>Año de nacimiento:</strong> {person.birth_year}
        </li>
        <li>
          <strong>Género:</strong> {person.gender}
        </li>
      </ul>

      <Link to="/people" style={{ display: "inline-block", marginTop: "1rem" }}>
        ← Volver al listado
      </Link>
    </main>
  );
}
