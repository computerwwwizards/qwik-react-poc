/** @jsxImportSource react */
import { qwikify$ } from "@builder.io/qwik-react";
import { useState } from "react";

function InfoCard({ path }: { path: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", maxWidth: "400px" }}>
      <h2 style={{ margin: "0 0 8px" }}>Ruta: {path}</h2>
      <p style={{ margin: "0 0 12px", color: "#555" }}>
        Este es un componente React renderizado dentro de Qwik.
      </p>
      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? "Ocultar" : "Ver más"}
      </button>
      {expanded && (
        <p style={{ marginTop: "12px", color: "#333" }}>
          Estado local de React funcionando correctamente en Qwik City.
        </p>
      )}
    </div>
  );
}

export const QInfoCard = qwikify$(InfoCard, { eagerness: "load" });
