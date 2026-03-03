import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signin } from "../../api/authapi";
import {Box,Paper,TextField,Button,Typography,Stack,Snackbar,Alert,CircularProgress} from "@mui/material";

function Signin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await signin({ email, password });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("name", res.data.name);
      setSuccess("Login successful!");
      setTimeout(()=> navigate("/calculator"), 1500);

    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
    <Box display="flex" justifyContent="center" mt={8}>
      <Paper sx={{ p: 4, width: 400 }}>
        <form onSubmit={handleSubmit}>
          <Typography variant="h5" mb={2}>
            Sign In
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />

            <TextField
              label="Password"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
            />

            <Button variant="contained" type="submit" fullWidth disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
            </Button>
          </Stack>
        </form>

        <Typography mt={2}>
          Don't have an account?{" "}
          <Button size="small" onClick={() => navigate("/signup")}>
            Sign Up
          </Button>
        </Typography>
      </Paper>
    </Box>
    <Snackbar
      open={!!error}
      autoHideDuration={4000}
      onClose={() => setError("")}
    >
      <Alert severity="error" onClose={() => setError("")}>
        {error}
      </Alert>
    </Snackbar>

    <Snackbar
      open={!!success}
      autoHideDuration={3000}
      onClose={() => setSuccess("")}
    >
      <Alert severity="success" onClose={() => setSuccess("")}>
        {success}
      </Alert>
    </Snackbar>
    </>
  );
}

export default Signin;