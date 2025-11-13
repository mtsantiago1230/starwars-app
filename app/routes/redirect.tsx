import { redirect } from "react-router";

export function loader() {
  return redirect("/people");
}

export default function Redirect() {
  return null; // nunca se renderiza
}
