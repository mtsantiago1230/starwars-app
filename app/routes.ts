import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  // Redirección desde "/"
  route("/", "routes/redirect.tsx"),

  route("people", "routes/people.tsx"),
  route("people/:id", "routes/people.$id.tsx"),
  route("planets", "routes/planets.tsx"),

  // Ruta para errores 404
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
