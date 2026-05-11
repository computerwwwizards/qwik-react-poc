/** @jsxImportSource react */
import { qwikify$ } from "@builder.io/qwik-react";
import { useState } from "react";
import { createBrowserRouter, RouterProvider, Link, useLoaderData } from "react-router";

interface Pokemon {
  name: string;
  id: number;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  sprites: { front_default: string };
}

async function pokemonLoader({ params }: { params: { name: string } }) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.name}`);
  if (!res.ok) throw new Error("Pokemon no encontrado");
  return res.json() as Promise<Pokemon>;
}

function PokemonPage() {
  const pokemon = useLoaderData() as Pokemon;

  return (
    <div style={{ padding: "16px" }}>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} width={96} height={96} />
      <h2 style={{ textTransform: "capitalize" }}>{pokemon.name}</h2>
      <p>ID: #{pokemon.id}</p>
      <p>Altura: {pokemon.height / 10}m</p>
      <p>Peso: {pokemon.weight / 10}kg</p>
      <p>Tipos: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
      <nav style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
        <Link to="/pikachu">Pikachu</Link>
        <Link to="/charmander">Charmander</Link>
      </nav>
    </div>
  );
}

function NotFound() {
  return <p>Ruta no encontrada en React Router.</p>;
}

function PokemonRouter() {
  const [router] = useState(() => {
    return createBrowserRouter([
      {
        path: "/pikachu",
        loader: () => pokemonLoader({ params: { name: "pikachu" } }),
        Component: PokemonPage,
        HydrateFallback: () => <p>Cargando Pikachu...</p>,
      },
      {
        path: "/charmander",
        loader: () => pokemonLoader({ params: { name: "charmander" } }),
        Component: PokemonPage,
        HydrateFallback: () => <p>Cargando Charmander...</p>,
      },
      { path: "*", element: <NotFound /> },
    ]);
  });

  return <RouterProvider router={router} />;
}

export const QPokemonRouter = qwikify$(PokemonRouter, { eagerness: "load", clientOnly: true });
