import { expect, test, vi } from "vitest";

// Arquivo temporário: cada erro abaixo deve travar o CI.
const variavelNaoUsada = "erro proposital";

vi.mock("pg");

test("tem um expect que nunca é executado", () => {
  const itens = [];
  for (const item of itens) {
    expect(item).toBe(true);
  }
});
