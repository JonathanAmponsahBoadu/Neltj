import { NextResponse } from "next/server";
import swaggerJSDoc from "swagger-jsdoc";

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Neltj API",
      version: "1.0.0",
      description: "API documentation for Neltj",
    },
    servers: [
      { url: "http://localhost:3000", description: "Local server" },
      { url: "https://api.neltj.com", description: "Production server" },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ BearerAuth: [] }],
  },
  apis: ["src/app/api/**/*.ts"],
});

export async function GET() {
  return NextResponse.json(swaggerSpec);
}
