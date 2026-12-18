import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("responde 200 com o status da aplicação e do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);

    const banco = corpo.dependencies.database;
    expect(banco.version).toBe("19.0");
    expect(banco.max_connections).toBe(100);
    expect(banco.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  test("responde em JSON", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    await resposta.json();
  });
});
