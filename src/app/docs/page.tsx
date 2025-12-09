// /app/docs/page.tsx
"use client";

import dynamic from "next/dynamic";
// @ts-expect-error: No type declarations for this side-effect CSS import
import "swagger-ui-react/swagger-ui.css";
// @ts-expect-error: No type declarations for this side-effect CSS import
import "./swagger-page.css"; // <-- import your CSS

const SwaggerUI = dynamic(() => import("swagger-ui-react"), { ssr: false });

export default function SwaggerPage() {
  return (
    <div className="swagger-container">
      <SwaggerUI url="/api/swagger-spec" />
    </div>
  );
}
