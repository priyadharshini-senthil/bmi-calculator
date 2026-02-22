// Hero.jsx

const Hero = () => {
  return (
    <div style={{
      backgroundImage: "url('https://images.pexels.com/photos/458917/pexels-photo-458917.jpeg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "white",
      textAlign: "center",
      padding: "120px 20px"
    }}>
      <h1 style={{fontSize: "40px"}}>Welcome to Tourist Guide App</h1>
      <p style={{fontSize: "18px"}}>Explore the best travel destinations!</p>
      <button style={{
        padding: "10px 25px",
        background: "orange",
        border: "none",
        color: "white",
        fontSize: "16px",
        cursor: "pointer",
        marginTop: "20px"
      }}>
        Get Started
      </button>
    </div>
  );
};

export default Hero;