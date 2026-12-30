import { beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@/lib/prisma";
import { createTransfer } from "./createTransfer.actions";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    accountBanks: { findUnique: vi.fn(), update: vi.fn() },
    transfers: { create: vi.fn() },
    $transaction: vi.fn(),
  },
}));

vi.mock("@/actions/users/getUserAuth.actions", () => ({
  getUserAuth: vi.fn().mockResolvedValue("user-1"),
}));

const transfer = {
  date: new Date("2025-01-10"),
  sourceBankId: "source",
  destinationBankId: "destination",
  amount: 1000,
};

describe("createTransfer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(prisma.accountBanks.findUnique).mockImplementation(((args: {
      where: { id: string };
    }) =>
      Promise.resolve({
        amount: args.where.id === "source" ? 5000 : 200,
      })) as never);
  });

  it("debita a origem e credita o destino", async () => {
    const result = await createTransfer(transfer);

    expect(result.success).toBe(true);
    expect(prisma.accountBanks.update).toHaveBeenCalledWith({
      where: { userId: "user-1", id: "source" },
      data: { amount: 4000 },
    });
    expect(prisma.accountBanks.update).toHaveBeenCalledWith({
      where: { userId: "user-1", id: "destination" },
      data: { amount: 1200 },
    });
    expect(prisma.$transaction).toHaveBeenCalledOnce();
  });

  it("recusa transferência para a mesma conta", async () => {
    const result = await createTransfer({
      ...transfer,
      destinationBankId: "source",
    });

    expect(result.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
