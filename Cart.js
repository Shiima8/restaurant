import { Link } from 'react-router-dom';

function Cart({ cart, removeFromCart, total }) {
  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--primary-blue)', marginBottom: '20px' }}>Your Cart</h1>
      
      {cart.length === 0 ? (
        <h2 style={{color: 'black',}}>Your cart is empty. <a href="/menu">Go back to menu</a></h2>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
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
          </div>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '15px', 
            borderRadius: '8px', 
            boxShadow: 'var(--shadow)',
            marginBottom: '20px'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontWeight: 'bold',
              fontSize: '18px',
              color: 'var(--dark-text)'
            }}>
              <span>Total:</span>
              <span style={{ color: 'var(--accent-green)' }}>${total.toFixed(2)}</span>
            </div>
          </div>
          <Link to="/checkout">
            <button 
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
              Proceed to Checkout
            </button>
          </Link>
        </>
      )}
    </main>
  );
}

export default Cart;