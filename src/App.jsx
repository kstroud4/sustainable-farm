import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Footer from "./components/footer"; //Import footer component
// Import components for each tab
import SpanishGoat from "./components/SpanishGoat";
import RedWaddlePigs from "./components/RedWaddlePigs";
import StCroixSheep from "./components/StCroixSheep";
import AkbashDogs from "./components/AkbashDogs";


const App = () => {
  return (
    <Router>
      <div style={{ textAlign: "center", margin: "20px" }}>

           {/* Header Section */}
        <header
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "20px", 
            fontSize: "20px",
          }}
        >
          <h1>Welcome to Restyn Farm</h1>
          <p>Family-Owned Sustainable Farming</p>
        </header>

        {/* Navigation Bar */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/spanish-goat" style={{ margin: "0 15px" }}>Spanish Goat</Link>
          <Link to="/red-waddle-pigs" style={{ margin: "0 15px" }}>Red Waddle Pigs</Link>
          <Link to="/st-croix-sheep" style={{ margin: "0 15px" }}>St. Croix Sheep</Link>
          <Link to="/akbash-dogs" style={{ margin: "0 15px" }}>Akbash Guardian Dogs</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/spanish-goat" element={<SpanishGoat />} />
          <Route path="/red-waddle-pigs" element={<RedWaddlePigs />} />
          <Route path="/st-croix-sheep" element={<StCroixSheep />} />
          <Route path="/akbash-dogs" element={<AkbashDogs />} />
        </Routes>
        <Footer/>
    </div>
    </Router>
  );
};

export default App;
