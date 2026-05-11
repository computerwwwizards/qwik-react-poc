import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      <h1>Hi 👋</h1>
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          maxWidth: "300px",
          marginTop: "16px",
        }}
      >
        <h2 style={{ margin: "0 0 8px" }}>Pikachu</h2>
        <p style={{ margin: "0 0 12px", color: "#555" }}>
          Descubre todo sobre Pikachu, el Pokémon eléctrico más famoso.
        </p>
        <Link href="/pikachu" style={{ color: "#0070f3", textDecoration: "none" }}>
          Ver detalles →
        </Link>
      </div>
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
