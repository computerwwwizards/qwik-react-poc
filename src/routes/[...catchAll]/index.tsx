import { component$ } from "@builder.io/qwik";
import { useNavigate } from "@builder.io/qwik-city";
import type { DocumentHead, StaticGenerateHandler } from "@builder.io/qwik-city";
import { QPokemonRouter } from "~/integrations/react/pokemon-router";

export default component$(() => {
  const nav = useNavigate();

  return (
    <>
      <button onClick$={() => nav("/")}>← Back</button>
      <QPokemonRouter />
    </>
  );
});

export const onStaticGenerate: StaticGenerateHandler = () => {
  return {
    params: [{ catchAll: "pikachu" }, { catchAll: "charmander" }],
  };
};

export const head: DocumentHead = {
  title: "Página dinámica",
};
