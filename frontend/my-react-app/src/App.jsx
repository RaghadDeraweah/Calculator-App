import { Routes, Route, Navigate } from "react-router-dom";
import Calculator from "./pages/Calculator/Calculator";
import Signin from "./pages/auth/Signin";
import Signup from "./pages/auth/Signup";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="App">
      <Navbar />


      <Routes>
        <Route path="/" element={<Navigate to="/signin" />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    </div>
  );
}

export default App;