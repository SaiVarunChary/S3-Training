import React from "react";
import { Link,Route,Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";
import Register from "./Register";

const App=()=>{
  return(<>
  <div>
    <h2>S3 Data com</h2>
  </div>
  <div>
    <Link to="/" style={{marginRight:100}}>Home</Link>
    <Link to="/about" style={{marginRight:100}}>About</Link>
    <Link to="/contact" style={{marginRight:100}}>Contactt</Link>
    <Link to="/login" style={{marginRight:100}}>Login</Link>
    <Link to="/register" style={{marginRight:100}}>Register</Link>
  </div>
  <div>
    <Routes>
    <Route path="/" element={<Home />}></Route>
    <Route path="/about" element={<About />}></Route>
    <Route path="/contact" element={<Contact />}></Route>
    <Route path="/login" element={<Login />}></Route>
    <Route path="/register" element={<Register />}></Route>
    </Routes>
  </div>
  <div>
    <h4>@copyright - 2026 S3Datacom</h4>
  </div>

  </>)
}
export default App