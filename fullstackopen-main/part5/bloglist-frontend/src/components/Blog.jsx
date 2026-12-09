import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Link as MuiLink,
} from "@mui/material";

const Blog = ({ blog, handleLike, handleDelete, user }) => {
  const navigate = useNavigate();

  if (!blog) {
    return null;
  }

  const onDelete = async () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await handleDelete(blog.id);
      navigate("/");
    }
  };

  const isOwner = blog.user && user && blog.user.username === user.username;

  return (
    <Card variant="outlined" sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title} — {blog.author}
        </Typography>

        <Box sx={{ mb: 1.5 }}>
          <MuiLink href={blog.url} target="_blank" rel="noreferrer">
            {blog.url}
          </MuiLink>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
          <Typography variant="body1">{blog.likes} likes</Typography>
          {user && (
            <Button
              size="small"
              variant="contained"
              onClick={() => handleLike(blog)}
            >
              like
            </Button>
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          added by {blog.user?.name}
        </Typography>

        {isOwner && (
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={onDelete}
          >
            remove
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default Blog;
