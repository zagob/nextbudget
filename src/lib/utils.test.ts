import {
  cn,
  formatAmountNegative,
  transformToCents,
  transformToCurrency,
  validationInputAmount,
} from "./utils";

describe("cn", () => {
  it("mescla classes e remove conflitos do Tailwind", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-red-500", { "text-green-500": true })).toBe(
      "text-green-500"
    );
  });
});

describe("transformToCurrency", () => {
  it("formata centavos para BRL corretamente", () => {
    expect(transformToCurrency(0)).toBe("R$\u00A00,00");
    expect(transformToCurrency(12345)).toBe("R$\u00A0123,45");
  });
});

describe("transformToCents", () => {
  it("converte string BRL para centavos", () => {
    expect(transformToCents("R$ 1.234,56")).toBe(123456);
    expect(transformToCents("123,45")).toBe(12345);
    expect(transformToCents(" R$  0,00 ")).toBe(0);
  });
});

describe("validationInputAmount", () => {
  it("normaliza qualquer entrada para moeda BRL com 2 casas", () => {
    expect(validationInputAmount("")).toBe("R$\u00A00,00");
    expect(validationInputAmount("1234")).toBe("R$\u00A012,34");
    expect(validationInputAmount("R$ 1.234,56")).toBe("R$\u00A01.234,56");
    expect(validationInputAmount("abc12x3,4y")).toBe("R$\u00A012,34");
  });
});

describe("formatAmountNegative", () => {
  it("insere espaço após o hífen", () => {
    expect(formatAmountNegative("-123")).toBe("- 123");
    expect(formatAmountNegative("123")).toBe("123");
  });
});
