import { Routes, Route, Link } from "react-router-dom";
import "./App.css"
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import About from "./Pages/About"
import User from "./Pages/User";

function App() {
  return(
    <div>
      <nav>
        <Link to="/Login">Login</Link> |{" "}
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<User />} />
        
      </Routes>
    </div>
  )  
}

export default App;