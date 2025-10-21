import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginRegisterModal from "./LoginRegisterModal";
import { ThemeProvider } from "../../Context/ThemeContext";

// Custom render helper to wrap components with ThemeProvider
const renderWithProvider = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe("LoginRegisterModal", () => {
  const mockOnClose = vi.fn();
  const mockSetCurrentPage = vi.fn();

  beforeEach(() => {
    mockOnClose.mockClear();
    mockSetCurrentPage.mockClear();
  });

  it("does not render when isOpen is false", () => {
    renderWithProvider(
      <LoginRegisterModal
        isOpen={false}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders login form when isOpen is true", () => {
    renderWithProvider(
      <LoginRegisterModal
        isOpen={true}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /close modal/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  it("switches between login and register forms", async () => {
    renderWithProvider(
      <LoginRegisterModal
        isOpen={true}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    const toggleBtn = screen.getByRole("button", { name: /register/i });
    await userEvent.click(toggleBtn);

    // After switching
    expect(
      screen.getByRole("button", { name: /register/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    renderWithProvider(
      <LoginRegisterModal
        isOpen={true}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    const closeBtn = screen.getByRole("button", { name: /close modal/i });
    await userEvent.click(closeBtn);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("shows validation error if fields are empty on submit", async () => {
    renderWithProvider(
      <LoginRegisterModal
        isOpen={true}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    const submitBtn = screen.getByRole("button", { name: /login/i });
    await userEvent.click(submitBtn);

    const alerts = await screen.findAllByRole("alert");
    expect(alerts.length).toBeGreaterThan(0);
  });

  it("submits login form correctly", async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            success: true,
            data: { user: { name: "Test User" } },
          }),
      } as any)
    );

    renderWithProvider(
      <LoginRegisterModal
        isOpen={true}
        onClose={mockOnClose}
        setCurrentPage={mockSetCurrentPage}
      />
    );

    const emailInput = screen.getByRole("textbox", { name: /email/i });
    const passwordInput = screen.getByLabelText("Password", {
      selector: "input",
    }); // ✅ select input only

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    const submitBtn = screen.getByRole("button", { name: /login/i });
    await userEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockSetCurrentPage).toHaveBeenCalledWith(0);
    });
  });
});
