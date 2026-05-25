function Footer() {
  // Sample review data
  let reviews = [
    {
      id: 1,
      customer: "Joshua Alabukun.",
      rating: 5,
      comment: "The Jollof Rice was absolutely delicious! Reminded me of home. Fast delivery too!"
    },
    {
      id: 2,
      customer: "David Adeleke.",
      rating: 4,
      comment: "Great Suya! Spices were on point. Will definitely order again."
    },
    {
      id: 3,
      customer: "Fatima Agaba.",
      rating: 5,
      comment: "Best Egusi Soup I've had outside Nigeria. Authentic taste, excellent packaging."
    },
    {
      id: 4,
      customer: "Seun Shedrack.",
      rating: 5,
      comment: "This is proberly one of the best Jollof i have tasted in a long while."
    },
    {
      id: 4,
      customer: "Mallam Jimmy.",
      rating: 5,
      comment: "Very Fast and reliable."
    }
  ];

  return (
    <footer
      className="footer"
      style={{
        backgroundColor: 'var(--primary-blue)',
        color: 'white',
        padding: '40px 20px 20px 20px',
        textAlign: 'center',
        marginTop: '40px'
      }}
    >
      {/* Reviews Section */}
      <div style={{ marginBottom: '100px', marginTop: '10px' }}>
        <h3 style={{ color: 'var(--light-text)', marginBottom: '100px' }}>What Our Customers Say</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {reviews.map(review => (
            <div
              key={review.id}
              style={{
                backgroundColor: 'rgba(14, 7, 7, 0.1)', // Slightly transparent background
                padding: '15px',
                borderRadius: '8px',
                maxWidth: '300px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
                <strong style={{ color: 'var(--light-text)' }}>{review.customer}</strong>
                <div style={{ marginLeft: 'auto', color: 'var(--accent-green)' }}>
                  
                </div>
              </div>
              <p style={{ margin: 0, fontStyle: 'italic' }}>"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
      {/* Original Copyright Section */}
      <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.2)', paddingTop: '20px' }}>
        <p>&copy; 2026 ChowNow. All rights reserved.</p>
      </div>
      
    </footer>
  );
}

export default Footer;