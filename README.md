# Qwik + React Router POC

A proof of concept exploring how Qwik City and React Router can coexist in a single app with soft navigation between them — no hard reloads, one build, one `index.html`.

## Why

Modern frontend teams often have existing React component ecosystems they want to preserve while adopting a faster, resumability-based framework like Qwik. This POC answers the question: **can you run Qwik and React Router side by side without giving up SPA-style navigation?**

The answer is yes — Qwik City owns the shell and the `/` route, React Router owns everything under `/*`, and navigation between them is seamless because it's all one app.

## Architecture

```
/                   → Qwik City (SSG, pre-rendered at build time)
/*  (e.g /pikachu)  → Qwik City catch-all shell + React Router (client-side)
```

### How it works

1. **Qwik City** handles routing at the framework level. The `/` route is a pure Qwik page, statically generated at build time.

2. **Catch-all route** (`src/routes/[...catchAll]/index.tsx`) catches every path that isn't `/`. It renders a minimal Qwik shell (back button) and mounts the React app.

3. **React Router** (`src/integrations/react/pokemon-router.tsx`) is wrapped with `qwikify$` and rendered as a Qwik island with `clientOnly: true` — it never runs on the server, avoiding `document is not defined` errors during SSG.

4. **`createBrowserRouter`** is instantiated inside a `useState` initializer so it only runs in the browser, after hydration.

5. **Route loaders** in React Router fetch data from the PokéAPI before rendering each route component.

6. **`onStaticGenerate`** tells the SSG adapter which catch-all paths to pre-render as static HTML shells (`/pikachu`, `/charmander`). React hydrates and React Router takes over on the client.

7. **Soft navigation**: clicking a `<Link>` from `/` to `/pikachu` is a Qwik City client-side navigation. Once inside `/*`, links between React routes are handled by React Router — no full page reloads anywhere.

### Key files

```
src/
├── routes/
│   ├── index.tsx                        # Qwik-only home page (SSG)
│   └── [...catchAll]/
│       └── index.tsx                    # Shell for all /* routes + onStaticGenerate
└── integrations/
    └── react/
        └── pokemon-router.tsx           # React Router wrapped with qwikify$
adapters/
└── static/
    └── vite.config.ts                   # SSG adapter config
```

## Commands

```shell
pnpm dev        # development server (SSR mode)
pnpm build      # SSG build → outputs to dist/
pnpm preview    # serve dist/ locally with static file server
```

## Stack

- [Qwik](https://qwik.dev/) + [Qwik City](https://qwik.dev/docs/qwikcity/)
- [React 19](https://react.dev/) via [@builder.io/qwik-react](https://qwik.dev/docs/integrations/react/)
- [React Router v7](https://reactrouter.com/) (data mode)
- [PokéAPI](https://pokeapi.co/) for route loader data
- [Vite](https://vitejs.dev/) + static SSG adapter
