import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/vue";
import { test, expect, vi } from "vitest";
import axios from "axios";
import LoginComponent from "@/components/tasks/LoginComponent.vue";
import UserComponent from "@/components/UserComponent.vue";

vi.mock("axios");

async function runLoginTest(renderComponent = true) {
    if (!renderComponent) {
        render(LoginComponent);
    }

    const nameInput = screen.getByTestId("name-input");
    const passwordInput = screen.getByTestId("password-input");
    const submitButton = screen.getByTestId("submit-button");

    expect(screen.queryByText(/hello/i)).not.toBeInTheDocument();

    await fireEvent.update(nameInput, "Toma");
    await fireEvent.update(passwordInput, "123456789");
    await fireEvent.click(submitButton);

    expect(screen.getByText("Hello Toma")).toBeInTheDocument();
}

test("submit login form", async () => {
    await runLoginTest(false); // proveri da li ti treba render pre poziva
});

test("does not submit and are inputs empty", async () => {
    render(LoginComponent);

    const submitButton = screen.getByTestId("submit-button");
    await fireEvent.click(submitButton);

    expect(screen.queryByText(/hello/i)).not.toBeInTheDocument();
});

test("submit form and reset", async () => {
    render(LoginComponent);

    const nameInput = screen.getByTestId("name-input");
    const passwordInput = screen.getByTestId("password-input");

    expect(screen.queryByText(/hello/i)).not.toBeInTheDocument();

    await runLoginTest(true);

    const resetButton = screen.getByTestId("reset-button");
    await fireEvent.click(resetButton);

    expect(screen.queryByText(/hello/i)).not.toBeInTheDocument();
    expect(nameInput).toHaveValue("");
    expect(passwordInput).toHaveValue("");
});

test("show and hide errors on login form", async () => {
    render(LoginComponent);

    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
    expect(screen.queryByText("Password is required")).not.toBeInTheDocument();

    const submitButton = screen.getByTestId("submit-button");
    await fireEvent.click(submitButton);

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Password is required")).toBeInTheDocument();

    const nameInput = screen.getByTestId("name-input");
    const passwordInput = screen.getByTestId("password-input");

    await fireEvent.update(nameInput, "Toma");
    await fireEvent.update(passwordInput, "123456789");
    await fireEvent.click(submitButton);

    expect(screen.getByText("Hello Toma")).toBeInTheDocument();
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
    expect(screen.queryByText("Password is required")).not.toBeInTheDocument();
});


