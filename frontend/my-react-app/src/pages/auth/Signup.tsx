import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../../api/authapi";
import {Box,Paper,TextField,Button,Typography,Stack,Snackbar,Alert,CircularProgress} from "@mui/material";


function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#])[A-Za-z\d@$!%*?&^#]{8,}$/;
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number and special character"
      );
      setLoading(false);
      return;
    }

    try {
      await signup({ name, email, password });
      setSuccess("Account created successfully!");
      setTimeout(() => navigate("/signin"), 1500);
      //navigate("/signin");
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed");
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
            Create Account
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />

            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!password && !passwordRegex.test(password)}
              helperText={
                password && !passwordRegex.test(password)
                  ? "Must contain 8+ chars, uppercase, lowercase, number, special char"
                  : ""
              }
              fullWidth
            />

            <Button variant="contained" type="submit" fullWidth disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign Up"}
            </Button>
          </Stack>
        </form>

        <Typography mt={2}>
          Already have an account?{" "}
          <Button size="small" onClick={() => navigate("/signin")}>
            Sign In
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

export default Signup;