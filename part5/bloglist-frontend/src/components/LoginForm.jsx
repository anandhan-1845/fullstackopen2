import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({ username, password });
    setUsername("");
    setPassword("");
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        Log in to application
      </Typography>
      <form onSubmit={handleSubmit}>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="username"
            variant="standard"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="password"
            type="password"
            variant="standard"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </Box>
        <Button type="submit" variant="contained">
          login
        </Button>
      </form>
    </Box>
  );
};

export default LoginForm;
