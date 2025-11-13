import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("people", "routes/people.tsx"),
  route("people/:id", "routes/people.$id.tsx"),
  route("planets", "routes/planets.tsx"),
  // ruta para capturar otra ruta no definida
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
