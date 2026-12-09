import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  Navigate,
  useMatch,
  useNavigate,
} from "react-router-dom";
import {
  Container,
  AppBar,
  Toolbar,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Box,
} from "@mui/material";
import Blog from "./components/Blog";
import BlogForm from "./components/BlogForm";
import LoginForm from "./components/LoginForm";
import Notification from "./components/Notification";
import blogService from "./services/blogs";
import loginService from "./services/login";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState(null);

  const navigate = useNavigate();
  const match = useMatch("/blogs/:id");
  const matchedBlog = match
    ? blogs.find((blog) => blog.id === match.params.id)
    : null;

  useEffect(() => {
    const fetchBlogs = async () => {
      const initialBlogs = await blogService.getAll();
      setBlogs(initialBlogs);
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      const savedUser = JSON.parse(loggedUserJSON);
      setUser(savedUser);
      blogService.setToken(savedUser.token);
    }
  }, []);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handleLogin = async (credentials) => {
    try {
      const loggedInUser = await loginService.login(credentials);
      window.localStorage.setItem(
        "loggedBlogappUser",
        JSON.stringify(loggedInUser),
      );
      blogService.setToken(loggedInUser.token);
      setUser(loggedInUser);
      navigate("/");
    } catch {
      showNotification("wrong username or password", "error");
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem("loggedBlogappUser");
    blogService.setToken(null);
    setUser(null);
    navigate("/");
  };

  const addBlog = async (blogObject) => {
    try {
      const createdBlog = await blogService.create(blogObject);
      setBlogs(blogs.concat(createdBlog));
      showNotification(
        `a new blog ${createdBlog.title} by ${createdBlog.author} added`,
      );
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.error || "failed to create blog";
      showNotification(errorMsg, "error");
      return false;
    }
  };

  const likeBlog = async (blog) => {
    try {
      const updatedPayload = {
        user: blog.user?.id || blog.user,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url,
      };

      const returnedBlog = await blogService.update(blog.id, updatedPayload);
      const blogWithUser = {
        ...returnedBlog,
        user: blog.user,
      };

      setBlogs(blogs.map((b) => (b.id === blog.id ? blogWithUser : b)));
    } catch {
      showNotification("failed to update likes", "error");
    }
  };

  const deleteBlog = async (id) => {
    try {
      await blogService.remove(id);
      setBlogs(blogs.filter((b) => b.id !== id));
      showNotification("blog removed");
    } catch {
      showNotification("failed to delete blog", "error");
    }
  };

  const navButtonStyle = { "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } };
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes);

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={navButtonStyle}>
            blogs
          </Button>
          {user ? (
            <>
              <Button
                color="inherit"
                component={Link}
                to="/create"
                sx={navButtonStyle}
              >
                create new
              </Button>
              <Box
                sx={{
                  ml: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography variant="body2">{user.name} logged in</Typography>
                <Button
                  color="inherit"
                  onClick={handleLogout}
                  sx={navButtonStyle}
                >
                  logout
                </Button>
              </Box>
            </>
          ) : (
            <Button
              color="inherit"
              component={Link}
              to="/login"
              sx={navButtonStyle}
            >
              login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Typography variant="h4" sx={{ mt: 3, mb: 2 }}>
        blog app
      </Typography>
      <Notification notification={notification} />

      <Routes>
        <Route
          path="/"
          element={
            <TableContainer component={Paper}>
              <Table>
                <TableBody>
                  {sortedBlogs.map((blog) => (
                    <TableRow key={blog.id} className="blog">
                      <TableCell>
                        <Link to={`/blogs/${blog.id}`}>
                          {blog.title} {blog.author}
                        </Link>
                      </TableCell>
                      <TableCell align="right">{blog.user?.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          }
        />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate replace to="/" />
            ) : (
              <LoginForm onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/create"
          element={
            user ? (
              <BlogForm createBlog={addBlog} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={matchedBlog}
              handleLike={likeBlog}
              handleDelete={deleteBlog}
              user={user}
            />
          }
        />
      </Routes>
    </Container>
  );
};

export default App;
