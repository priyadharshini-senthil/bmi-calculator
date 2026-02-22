// FeaturedDestinations.jsx

import { destinations } from "./data";
import DestinationCard from "./DestinationCard";

const FeaturedDestinations = () => {
  return (
    <div>
      <h2>Featured Destinations</h2>
      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>
        {destinations.map((item) => (
          <DestinationCard key={item.id} destination={item} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedDestinations;