import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import Expenses from "./Expenses";

// Mock lazy-loaded ExpensesChart
vi.mock("../ExpensesChart", () => ({
  default: () => (
    <div data-testid="expenses-chart">Chart</div>
  ),
}));

describe("Expenses component", () => {
  const mockTransactions = [
    { _id: "1", title: "Groceries", amount: 1000, category: "Food", type: "expense", date: "2025-10-01" },
    { _id: "2", title: "Transport", amount: 500, category: "Travel", type: "expense", date: "2025-10-02" },
  ];

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders summary cards", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      json: async () => ({ success: true, data: { transactions: [] } }),
    } as any);

    render(<Expenses />);

    expect(screen.getByRole("region", { name: /total expenses/i })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /monthly budget/i })).toBeInTheDocument();
  });

  it("displays loading state while fetching", async () => {
    let resolveFetch: any;
    vi.spyOn(global, "fetch").mockReturnValueOnce(
      new Promise((resolve) => {
        resolveFetch = resolve;
      }) as any
    );

    render(<Expenses />);

    // Loading should appear immediately
    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    // Resolve fetch inside act
    await act(async () => {
      resolveFetch({
        json: async () => ({ success: true, data: { transactions: [] } }),
      });
    });

    // After fetch, loading should disappear
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
  });

  it("renders transactions correctly", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      json: async () => ({ success: true, data: { transactions: mockTransactions } }),
    } as any);

    render(<Expenses />);

    await waitFor(() => {
      expect(screen.getByText("Groceries")).toBeInTheDocument();
      expect(screen.getByText("Transport")).toBeInTheDocument();
      expect(screen.getByText("₹1000")).toBeInTheDocument();
      expect(screen.getByText("₹500")).toBeInTheDocument();
    });
  });

  it("renders lazy-loaded chart", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      json: async () => ({ success: true, data: { transactions: [] } }),
    } as any);

    render(<Expenses />);

    await waitFor(() => {
      expect(screen.getByTestId("expenses-chart")).toBeInTheDocument();
    });
  });
});
