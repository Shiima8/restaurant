import Hero from '../components/Hero';

function Home({ addToCart }) {
  return (
    <main
      style={{
        // Apply background to the main page container
        backgroundImage: "url('/images/plantain.jpeg')", // Adjust path as needed
        backgroundSize: 'cover',
        backgroundPosition: 'center top', // Might want to anchor to top if content scrolls over it
        backgroundRepeat: 'no-repeat',
        // Important: Ensure the background doesn't interfere with content readability
        // You might need an overlay here too, similar to the Hero example
        maxHeight: '150vh', // Ensure it covers at least the viewport height
        padding: '0 20px 40px 20px',
        maxWidth: '1500px',
        marginBottom: '-50px',
      }}
    >
      {/* Consider adding an overlay div here if needed for readability */}
      {/* <div style={{ backgroundColor: 'rgba(245, 247, 250, 0.8)', minHeight: '100%' }}> */}
        <Hero />
      {/* </div> */}
    </main>
  );
}

export default Home;