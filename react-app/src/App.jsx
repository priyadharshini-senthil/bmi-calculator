import { Routes, Route } from "react-router-dom";
import Navbar from "./Component/TouristGuide/Navbar";
import Hero from "./Component/TouristGuide/Hero";
import FeaturedDestinations from "./Component/TouristGuide/FeaturedDestinations";
import Itinerary from "./Component/TouristGuide/Itinerary";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/destinations" element={<FeaturedDestinations />} />
        <Route path="/profile" element={<Itinerary />} />
      </Routes>
    </>
  );
}

export default App;
