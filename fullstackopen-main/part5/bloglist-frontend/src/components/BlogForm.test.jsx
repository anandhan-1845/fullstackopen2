import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import BlogForm from "./BlogForm";

test("<BlogForm /> calls createBlog with the right details when a new blog is created", async () => {
  const createBlog = vi.fn().mockResolvedValue(true);
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <BlogForm createBlog={createBlog} />
    </MemoryRouter>,
  );

  await user.type(
    screen.getByLabelText("title:"),
    "Canonical string reduction",
  );
  await user.type(screen.getByLabelText("author:"), "Edsger W. Dijkstra");
  await user.type(
    screen.getByLabelText("url:"),
    "https://www.cs.utexas.edu/~EWD/",
  );
  await user.click(screen.getByText("create"));

  expect(createBlog.mock.calls).toHaveLength(1);
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: "Canonical string reduction",
    author: "Edsger W. Dijkstra",
    url: "https://www.cs.utexas.edu/~EWD/",
  });
});
