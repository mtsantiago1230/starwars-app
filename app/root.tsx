import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import type { Route } from "./+types/root";

import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <Meta />
        <Links />
      </head>

      <body className="bg-gray-100 text-gray-900 font-sans min-h-screen">
        <nav className="w-full bg-gray-900 text-white shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between py-4 px-4">
            <h2 className="text-xl font-bold text-blue-400">
              🌌 Star Wars App
            </h2>

            <div className="flex gap-6 text-gray-300">
              <Link to="/people" className="hover:text-white transition">
                Personajes
              </Link>
              <Link to="/planets" className="hover:text-white transition">
                Planetas
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "La página solicitada no existe."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold">{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="mt-4 p-4 bg-gray-900 text-gray-100 overflow-x-auto rounded-md">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
