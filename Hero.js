function Hero() {
  return (
    <section
      className="hero"
      style={{
        
        backgroundImage: "url('/images/plantain.jpeg')", 
        maxWidth: '1500vh',
        maxHeight: '1000vh',
        backgroundSize: 'cover', 
        backgroundPosition: 'center center', // Center the image both horizontally and vertically
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        justifyContent: 'center',
        alignContent: 'center',
        backgroundAttachment: 'flexible', // Optional: Makes background stay in place while scrolling (use cautiously)
        color: 'white',
        padding: '100px 20px', // Increased padding for better visual balance with background
        textAlign: 'center',
        marginBottom: '100px',
        position: 'relative', // Needed for overlay positioning
        marginLeft: '-50px',
        marginRight: '-20px',
      }}
    >
      {/* Optional Overlay for Better Text Readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(44, 62, 80, 0.7)', // Dark blue overlay with 70% opacity
          zIndex: 1, 
          maxWidth: '1500vh',
          marginLeft: '-1000px',
          marginRight: '0',
          marginBottom: '-150px',
        }}
      ></div>

      {/* Content Container */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1000px', margin: '0', padding: '0' }}> {/* Content sits above the overlay */}
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem',color: 'green'}}>Delicious Food Delivered Fast</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'green' }}>Order from your favorite restaurants featuring authentic Nigerian cuisine</p>
      
           <h2 style={{justifyContent: "flex-start", marginBottom: '20px', alignItems: 'center',  backgroundImage: "url('/images/jollof.jpeg')", borderRadius: '20px', fontStyle: 'italic'}}>🗣We Offer the best Home made African Dishes<br></br> direct to your Doorstep</h2>
          
           <p style={{display: "flex", justifyContent: 'center', gap: '20px', marginBottom: '20px', color: 'green'}}>The Leaders of Tommorow are the ones who eat with us</p>
           <button>
           <div style={{textAlign: 'center', margin: '0', textDecoration: "none", width: "100px"}}></div>
           <h1><a href="/menu" style={{color: 'green', fontSize: "20px", textDecoration: "none" }}>Menu</a></h1>

      </button>

      </div>
    </section>
  );
}


export default Hero;