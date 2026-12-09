import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Box, Typography } from "@mui/material";

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const addBlog = async (event) => {
    event.preventDefault();
    const created = await createBlog({
      title,
      author,
      url,
    });

    if (created) {
      setTitle("");
      setAuthor("");
      setUrl("");
      navigate("/");
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        create new
      </Typography>
      <form onSubmit={addBlog}>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="title:"
            variant="standard"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="author:"
            variant="standard"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="url:"
            variant="standard"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
          />
        </Box>
        <Button type="submit" variant="contained">
          create
        </Button>
      </form>
    </Box>
  );
};

export default BlogForm;
