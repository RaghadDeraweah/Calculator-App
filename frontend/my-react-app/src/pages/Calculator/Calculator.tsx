import { calculate } from "../../api/calcapi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {Box,Paper,TextField,Button,Typography,MenuItem,Stack,Snackbar,Alert,CircularProgress} from "@mui/material";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [oper, setOper] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/signin");
  }, []);

  const opMap: Record<string, string> = {
    "+": "add",
    "-": "sub",
    "*": "mul",
    "/": "div",
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!num1 || !num2) {
    setError("Both numbers are required");
    setResult(null);
    return;
    }

    if (isNaN(Number(num1)) || isNaN(Number(num2))) {
    setError("Inputs must be valid numbers");
    setResult(null);
    return;
    }

    if (!oper) {
    setError("Please select an operator");
    return;
    }

    if (oper === "/" && Number(num2) === 0) {
    setError("Cannot divide by zero");
    return;
    }
    setLoading(true);
    try {
      const res = await calculate({
        operation: opMap[oper],
        num1: parseFloat(num1),
        num2: parseFloat(num2),
      });

      setResult(res);
    } catch (error) {
    if (error instanceof Error) setError(error.message);
    else setError(String(error));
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
            Calculator
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="First Number"
              value={num1}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^-?\d*\.?\d*$/.test(value)) {
                    setNum1(value);
                  }
              }}
              fullWidth
            />

            <TextField
              label="Second Number"
              value={num2}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^-?\d*\.?\d*$/.test(value)) {
                    setNum2(value);
                  }
              }}
              fullWidth
            />

            <TextField
              select
              label="Operator"
              value={oper}
              onChange={(e) => setOper(e.target.value)}
              fullWidth
            >
              <MenuItem value="+">+</MenuItem>
              <MenuItem value="-">-</MenuItem>
              <MenuItem value="*">*</MenuItem>
              <MenuItem value="/">/</MenuItem>
            </TextField>

            <Typography>
              Result: {result !== null ? result : "-"}
            </Typography>

            <Button variant="contained" type="submit" fullWidth disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Calculate"}
              
            </Button>
          </Stack>
        </form>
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
    </>

  );
}

export default Calculator;

/*import { calculate } from "../../api/calcapi";
import { useState } from "react";
import styles from "./Calculator.module.css";
import InputField from "../../components/InputField/InputField";
import OperatorSelect from "../../components/OperatorSelect/OperatorSelect";
import Button from "../../components/Button/Button";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [oper, setOper] = useState("");
  const [result, setResult] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
    }
  }, []);

  const opMap :Record<string,string>= {
    "+": "add",
    "-": "sub",
    "*": "mul",
    "/": "div",
  };

  async function handleSubmit(e: { preventDefault: () => void; }) {
    e.preventDefault();

    if (!oper) {
      alert("Please select an operator");
      return;
    }

    try {
      const res = await calculate({ operation: opMap[oper], num1: parseFloat(num1), num2: parseFloat(num2) });
      setResult(res);
    } catch (error) {
      if(error instanceof Error){
      alert(error.message);        
      }else{
        alert(String(error))
      }
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Calculator</h2>

        <InputField
          label="First Number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <InputField
          label="Second Number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <OperatorSelect
          value={oper}
          onChange={(e) => setOper(e.target.value)}
        />

        <div className={styles.result}>
          Result: {result !== null ? result : "-"}
        </div>

        <Button>Calculate</Button>
      </form>
    </div>
  );
}

export default Calculator;*/