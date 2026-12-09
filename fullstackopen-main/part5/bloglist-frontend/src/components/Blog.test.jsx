import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Blog from "./Blog";

describe("<Blog />", () => {
  const sampleBlog = {
    id: "5a422a851b54a676234d17f7",
    title: "React patterns",
    author: "Michael Chan",
    url: "https://reactpatterns.com/",
    likes: 7,
    user: {
      username: "mluukkai",
      name: "Matti Luukkainen",
    },
  };

  // 5.27 case 1: unauthenticated user sees info and likes, but no buttons
  test("displays blog info and likes to unauthenticated users without buttons", () => {
    render(
      <MemoryRouter>
        <Blog blog={sampleBlog} user={null} />
      </MemoryRouter>,
    );

    expect(screen.getByText("React patterns Michael Chan")).toBeDefined();
    expect(screen.getByText("https://reactpatterns.com/")).toBeDefined();
    expect(screen.getByText("7 likes")).toBeDefined();

    expect(screen.queryByRole("button", { name: "like" })).toBeNull();
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull();
  });

  // 5.27 case 2: authenticated non-creator sees only the like button
  test("shows only the like button to authenticated users who are not the creator", () => {
    const otherUser = { username: "otheruser", name: "Other User" };

    render(
      <MemoryRouter>
        <Blog blog={sampleBlog} user={otherUser} />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: "like" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull();
  });

  // 5.27 case 3: blog creator sees both like and remove buttons
  test("shows both like and remove buttons to the blog creator", () => {
    const creatorUser = { username: "mluukkai", name: "Matti Luukkainen" };

    render(
      <MemoryRouter>
        <Blog blog={sampleBlog} user={creatorUser} />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: "like" })).toBeDefined();
    expect(screen.getByRole("button", { name: "remove" })).toBeDefined();
  });
});
