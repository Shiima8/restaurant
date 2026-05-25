import { useState } from 'react';

function Checkout({ cart, removeFromCart, total }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    // Simulate order placement
    setOrderPlaced(true);
    setTimeout(() => {
      // Clear cart after confirmation
      setOrderPlaced(false);
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <div style={{ 
        padding: '40px 20px', 
        textAlign: 'center',
        backgroundColor: 'var(--light-green)',
        minHeight: '50vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <h2 style={{ color: 'var(--accent-green)' }}>Order Placed Successfully!</h2>
        <p>Thank you for your order. Enjoy your meal!</p>
      </div>
    );
  }

  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--primary-blue)', marginBottom: '20px' }}>Checkout</h1>
      
      {cart.length === 0 ? (
        <p>Your cart is empty. <a href="/menu">Go back to menu</a></p>
      ) : (
        <>
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ color: 'var(--secondary-blue)' }}>Your Order</h2>
            {cart.map((item, index) => (
              <div 
                key={index} 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                <div>
                  <h4 style={{ margin: '0' }}>{item.name}</h4>
                  <p style={{ margin: '0', color: '#666' }}>${item.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(index)}
                  style={{
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    padding: '5px 10px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginTop: '20px', 
              paddingTop: '10px', 
              borderTop: '2px solid var(--border-color)',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              <span>Total:</span>
              <span style={{ color: 'var(--accent-green)' }}>${total.toFixed(2)}</span>
            </div>
          </div>

          <form style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: 'var(--shadow)' }}>
            <h3>Delivery Information</h3>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Full Name</label>
              <input 
                type="text" 
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Address</label>
              <input 
                type="text" 
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Phone Number</label>
              <input 
                type="tel" 
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                required
              />
            </div>
            <button 
              type="button"
              onClick={handlePlaceOrder}
              style={{
                backgroundColor: 'var(--accent-green)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              Place Order
            </button>
          </form>
        </>
      )}
    </main>
  );
}

export default Checkout;