
import { Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";
import About from "./About";
import Contact from "./Contact";
import Gallery from "./Gallery";
import LoginSignup from "./LoginSignup";
import Dash from "./Dash.jsx";

function App() {
  return (


        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/LoginSignup" element={<LoginSignup />} />
          <Route path="/Dash" element={<Dash />} />
        </Routes>
     
  );
}

export default App;
