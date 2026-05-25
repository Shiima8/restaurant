// src/pages/Menu.js
import FoodList from '../components/FoodList';

function Menu({ addToCart }) {
  return (
    <main style={{
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h1 style={{ color: 'var(--primary-blue)', textAlign: 'center', marginBottom: '30px' }}>Full Menu</h1>
      <FoodList addToCart={addToCart} />
    </main>
  );
}

export default Menu;