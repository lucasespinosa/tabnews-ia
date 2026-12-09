import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("responde 200 e mostra “Em Construção”", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    const html = await resposta.text();
    expect(html).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("responde 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
