import { useState } from 'react';


const initialFoodItems = [
  // Existing dishes
  {
    id: 1,
    name: "Jollof Rice",
    description: "Classic West African rice dish cooked in a rich tomato stew.",
    price: 12000,
    category: "Main Course",
    image: "/images/jollof.jpeg",  // ✅ Correct
  },
  {
    id: 2,
    name: "Suya (Spicy Grilled Meat)",
    description: "Marinated and grilled meat with spicy peanut sauce.",
    price: 10999,
    category: "Main Course",
    image: "/images/suya.jpeg",
  },
  {
    id: 3,
    name: "Egusi Soup",
    description: "Creamy melon seed soup with vegetables and protein.",
    price: 12400,
    category: "Soup",
    image: "/images/egusi soup.jpeg",
  },
  {
    id: 4,
    name: "Pounded Yam & Efo Riro",
    description: "Smooth pounded yam served with vegetable soup.",
    price: 15300,
    category: "Main Course",
    image: "/images/pounded yam.jpeg",
  },
  {
    id: 5,
    name: "Moi Moi",
    description: "Savory bean pudding steamed in leaves.",
    price: 6600,
    category: "Snack",
    image: "/images/moimoi.jpeg",
  },
  {
    id: 6,
    name: "Akara & Bread",
    description: "Deep-fried bean cakes served with bread.",
    price: 5000,
    category: "Breakfast/Snack",
    image: "/images/akarabread.jpeg",
  },
  {
    id: 7,
    name: "Grilled Catfish",
    description: "Seasoned catfish grilled to perfection.",
    price: 24999,
    category: "Main Course",
    image: "/images/grilledfish.jpeg",
  },
  {
    id: 8,
    name: "Plantain Porridge",
    description: "Sweet plantains cooked in palm oil with spices.",
    price: 16999,
    category: "Main Course",
    image: "/images/porride.jpeg",
  },
  // New Nigerian Dishes Added Below
  {
    id: 9,
    name: "Amala & Ewedu",
    description: "Yam flour paste with jute leaf soup.",
    price: 18000,
    category: "Main Course",
    image: "/images/amala.jpeg",
  },
  {
    id: 10,
    name: "Fried Plantain",
    description: "Ripe plantains fried until golden brown.",
    price: 8900,
    category: "Side Dish",
    image: "/images/plantain.jpeg",
  },
  {
    id: 11,
    name: "Pepper Soup",
    description: "Hot and spicy broth with meat or fish.",
    price: 14999,
    category: "Soup",
    image: "/images/pepper soup recipe.jpeg",
  },
  {
    id: 12,
    name: "Ofada Rice",
    description: "Local brown rice served with palm oil stew.",
    price: 19400,
    category: "Main Course",
    image: "/images/Ofada Rice.jpeg",
  },
  {
    id: 13,
    name: "Banga Soup",
    description: "Palm fruit soup often eaten with starch.",
    price: 23000,
    category: "Soup",
    image: "/images/bangasoup.jpeg",
  },
  {
    id: 14,
    name: "Puff Puff",
    description: "Sweet, deep-fried dough balls.",
    price: 6250,
    category: "Snack",
    image: "/images/puff.jpeg",
  },
  {
    id: 15,
    name: "Dodo Ikire (Fried Plantain)",
    description: "Sliced plantain fried with onions and spices.",
    price: 25900,
    category: "Side Dish",
   image: "/images/omo.jpeg",
  },
  {
    id: 16,
    name: "Ogbono Soup",
    description: "Slimy soup made from mango seeds.",
    price: 20000,
    category: "Soup",
    image: "/images/ogbono.jpeg",
  },
  {
    id: 17,
    name: "Ila Asepo (Mixed Beans)",
    description: "Mixed beans with corn and yam.",
    price: 15900,
    category: "Main Course",
    image: "/images/ila.jpeg",
  },
  {
    id: 18,
    name: "Kilishi",
    description: "Spicy dried meat snack.",
    price: 21250,
    category: "Snack",
    image: "/images/kilishi.jpeg",
  },
  {
    id: 19,
    name: "Ewa Agoyin",
    description: "Bean stew with plantain and pepper sauce.",
    price: 15600,
    category: "Main Course",
    image: "/images/Ewa Agoyin.jpeg",
  },
  {
    id: 20,
    name: "Semovita & White Soup",
    description: "Semolina with light, flavorful soup.",
    price: 17500,
    category: "Main Course",
    image: "/images/whitesoup.jpeg",
  }
  // Add more items as needed...
];

function FoodList({ addToCart }) {
  const [foodItems] = useState(initialFoodItems);

  return (
    <section className="food-list-section">
      <h2 style={{ color: 'var(--primary-blue)', textAlign: 'center', marginBottom: '30px' }}>Our Menu - Featuring The Best Nigerian Delicacies</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        padding: '0 20px'
      }}>
        {foodItems.map(item => (
          <div
            key={item.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow)',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
           <img src={item.image} alt={item.name} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 10px 0', color: 'var(--dark-text)' }}>{item.name}</h3>
              <p style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>{item.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--accent-green)' }}>₦{item.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    backgroundColor: 'var(--accent-green)',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FoodList;