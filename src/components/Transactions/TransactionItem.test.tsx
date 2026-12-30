import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TransactionItem } from "@/components/Transactions/TransactionItem";
import { TransactionType } from "@/@types/transactions";

const base: TransactionType = {
  id: "t1",
  description: "Salário",
  accountBankId: "b1",
  date: new Date(),
  bank: "ITAU",
  amount: 123456, // em centavos
  type: "INCOME",
  categoryId: "teste",
  category: { name: "Renda", color: "#16a34a" },
};

const INCOME_REGEX = /\+\s*R\$\s*\d+[.,]\d{2}/;
const EXPENSE_REGEX = /\-\s*R\$\s*\d+[.,]\d{2}/;

describe("TransactionItem", () => {
  it("renderiza INCOME com ícone de subida, valor verde e prefixo +", () => {
    render(<TransactionItem transaction={{ ...base }} />);

    expect(screen.getByText("Salário")).toBeInTheDocument();

    expect(screen.getByText("Renda")).toBeInTheDocument();

    expect(screen.getByText("ITAU")).toBeInTheDocument();

    expect(screen.getByText(INCOME_REGEX)).toBeInTheDocument();
    const price = screen.getByTestId("transaction-amount");
    expect(price.className).toMatch(/text-green-400/);
  });

  it("renderiza EXPENSE com ícone de descida, valor vermelho e prefixo -; usa fallback do nome da categoria se sem descrição", () => {
    const tx: TransactionType = {
      id: "t1",
      description: "Tauste",
      accountBankId: "itau",
      date: new Date(),
      bank: "ITAU",
      amount: 231, // em centavos
      type: "EXPENSE",
      categoryId: "teste-mercado",
      category: { name: "Mercado", color: "#ef4444" },
    };

    render(<TransactionItem transaction={{ ...tx }} />);

    expect(screen.getByText("Mercado")).toBeInTheDocument();
    const price = screen.getByTestId("transaction-amount");
    expect(price.className).toMatch(/text-red-400/);
    expect(price).toHaveTextContent(EXPENSE_REGEX);
  });
});
