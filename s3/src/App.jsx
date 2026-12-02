import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import How from "./pages/How";
import What from "./pages/What";
import Footer from "./components/Footer"


function App(){
  return(<>
  <Navbar/>
  <Routes>
    <Route path="/" element={
      <>
      <Home />
      <What />
      <How />
      </>
    } />
    
  </Routes>
  <Footer/>
  </>)

}
export default App;