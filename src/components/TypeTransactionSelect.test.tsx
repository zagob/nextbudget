import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TypeTransactionSelect } from "./TypeTransactionSelect";

describe("TypeTransactionSelect", () => {
  it("renderiza opções Saída e Entrada", () => {
    const { container } = render(
      <TypeTransactionSelect
        type="single"
        value="INCOME"
        onValueChange={() => {}}
      />
    );

    expect(screen.getByText("Saída")).toBeInTheDocument();
    expect(screen.getByText("Entrada")).toBeInTheDocument();

    const buttons = container.querySelectorAll("button");
    expect(buttons.length).toBe(2);
  });

  it("marca visualmente a opção selecionada via prop value", () => {
    render(
      <TypeTransactionSelect
        type="single"
        value="INCOME"
        onValueChange={() => {}}
      />
    );

    const saida = screen.getByText("Saída").closest("button");
    const entrada = screen.getByText("Entrada").closest("button");

    expect(entrada).toHaveAttribute("data-state", "on"); // Radix coloca data-state
    expect(saida).not.toHaveAttribute("data-state", "on");

    expect(entrada?.className).toMatch(/pointer-events-none/);
  });

  it("chama onValueChange ao selecionar outra opção", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <TypeTransactionSelect
        type="single"
        value="INCOME"
        onValueChange={onValueChange}
      />
    );

    await user.click(screen.getByText("Saída"));
    expect(onValueChange).toHaveBeenCalledWith("EXPENSE");
  });

  it("não chama onValueChange ao clicar na opção já selecionada", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <TypeTransactionSelect
        type="single"
        value="INCOME"
        onValueChange={onValueChange}
      />
    );

    await user.click(screen.getByText("Entrada"));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
