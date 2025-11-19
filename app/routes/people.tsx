import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { getPeople } from "../services/swapiService";
import Pagination from "~/components/Pagination";

export const meta = () => {
  return [{ title: "Personajes de Star Wars" }];
};

export default function PeoplePage() {
  const [people, setPeople] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const ordenar = searchParams.get("ordenar") || "nombre";

  useEffect(() => {
    const fetchPeople = async () => {
      setLoading(true);
      let allPeople: any[] = [];
      let nextPage = 1;

      // Obtener hasta 50 personajes (5 páginas de 10)
      while (allPeople.length < 50 && nextPage) {
        const data = await getPeople(nextPage);
        allPeople = [...allPeople, ...data.results];
        nextPage = data.next ? nextPage + 1 : 0; // venia con null
      }

      allPeople = allPeople.slice(0, 50);

      // Ordenar según parámetro
      if (ordenar === "nombre") {
        allPeople.sort((a, b) => a.name.localeCompare(b.name));
      } else if (ordenar === "peso") {
        allPeople.sort((a, b) => {
          const massA =
            a.mass === "unknown"
              ? Infinity
              : parseFloat(a.mass.replace(",", ""));
          const massB =
            b.mass === "unknown"
              ? Infinity
              : parseFloat(b.mass.replace(",", ""));
          return massA - massB;
        });
      } else if (ordenar === "altura") {
        allPeople.sort((a, b) => {
          const heightA =
            a.height === "unknown" ? Infinity : parseFloat(a.height);
          const heightB =
            b.height === "unknown" ? Infinity : parseFloat(b.height);
          return heightA - heightB;
        });
      }

      // Paginación local
      const start = (page - 1) * 10;
      const end = start + 10;
      setPeople(allPeople.slice(start, end));
      setLoading(false);
    };

    fetchPeople();
  }, [page, ordenar]);

  if (loading) return <p style={{ padding: "1rem" }}>Cargando personajes...</p>;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Personajes de Star Wars</h1>
      <p>
        Orden actual: <strong>{ordenar}</strong>
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <Link to="/people?ordenar=nombre" style={{ marginRight: "10px" }}>
          Ordenar por nombre
        </Link>
        <Link to="/people?ordenar=peso" style={{ marginRight: "10px" }}>
          Ordenar por peso
        </Link>
        <Link to="/people?ordenar=altura">Ordenar por altura</Link>
      </div>

      <ul>
        {people.map((p) => {
          // Obtener el ID desde la URL del personaje
          const id = p.url.split("/").filter(Boolean).pop();

          return (
            <li key={id}>
              <Link
                to={`/people/${id}`}
                style={{ color: "#58a6ff", textDecoration: "none" }}
              >
                <strong>{p.name}</strong>
              </Link>
              <span>
                {" "}
                — Altura: {p.height} — Peso: {p.mass}
              </span>
            </li>
          );
        })}
      </ul>

      <Pagination page={page} setPage={setPage} />
    </main>
  );
}
