import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

async function addTodos(user, ...titles) {
  const input = screen.getByLabelText("New todo");
  for (const t of titles) await user.type(input, `${t}{Enter}`);
}

test("adds a todo and clears the input", async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTodos(user, "Buy milk");
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
  expect(screen.getByLabelText("New todo")).toHaveValue("");
  expect(screen.getByText("1 item left")).toBeInTheDocument();
});

test("ignores blank input", async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTodos(user, "   ");
  expect(screen.getByText("Add your first task above.")).toBeInTheDocument();
});

test("filters active and completed todos", async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTodos(user, "One", "Two");
  await user.click(screen.getByText("One"));

  await user.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByText("One")).toBeInTheDocument();
  expect(screen.queryByText("Two")).not.toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Active" }));
  expect(screen.getByText("Two")).toBeInTheDocument();
  expect(screen.queryByText("One")).not.toBeInTheDocument();
});

test("deletes and clears completed todos", async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTodos(user, "One", "Two", "Three");
  await user.click(screen.getByLabelText("Delete Two"));
  expect(screen.queryByText("Two")).not.toBeInTheDocument();

  await user.click(screen.getByText("One"));
  await user.click(screen.getByRole("button", { name: "Clear completed" }));
  expect(screen.queryByText("One")).not.toBeInTheDocument();
  expect(screen.getByText("Three")).toBeInTheDocument();
});

test("persists todos to localStorage", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await addTodos(user, "Remember me");
  unmount();
  render(<App />);
  expect(screen.getByText("Remember me")).toBeInTheDocument();
});
