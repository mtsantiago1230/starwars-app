import { useEffect, useState } from "react";
import { getPlanets } from "../services/swapiService";
import { Link } from "react-router";

export const meta = () => {
  return [{ title: "Planetas y sus residentes | Star Wars" }];
};

export default function PlanetsPage() {
  const [planetsData, setPlanetsData] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        setLoading(true);
        const allPlanets: Record<string, string[]> = {};
        let nextUrl: string | null = "https://swapi.dev/api/planets/";

        while (nextUrl) {
          const { results, next } = await getPlanets(nextUrl);

          // Hacer todas las peticiones de residentes en paralelo
          await Promise.all(
            results.map(async (planet: any) => {
              if (planet.residents.length === 0) {
                allPlanets[planet.name] = ["(sin residentes)"];
              } else {
                const residentNames = await Promise.all(
                  planet.residents.map(async (url: string) => {
                    try {
                      const res = await fetch(url);
                      const data = await res.json();
                      return data.name;
                    } catch {
                      return "(error al cargar)";
                    }
                  })
                );
                allPlanets[planet.name] = residentNames;
              }
            })
          );

          nextUrl = next;
        }

        setPlanetsData(allPlanets);
      } catch (err) {
        console.error(err);
        setError("Error al obtener los planetas");
      } finally {
        setLoading(false);
      }
    };

    fetchPlanets();
  }, []);

  if (loading) return <p style={{ padding: "1rem" }}>Cargando planetas...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Planetas y sus residentes</h1>
      <pre
        style={{
          background: "#111",
          color: "#0f0",
          padding: "1rem",
          borderRadius: "8px",
          overflowX: "auto",
        }}
      >
        {JSON.stringify(planetsData, null, 2)}
      </pre>

      <Link to="/people" style={{ display: "inline-block", marginTop: "1rem" }}>
        ← Volver al listado
      </Link>
    </main>
  );
}
