import { useState } from 'react';
import HeroVideo from './components/HeroVideo';
import ImageSection from './components/ImageSection';
import Musica from './components/Musica';
import Activities from './components/Activities';
import Cart from './components/Cart';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (activity) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === activity.id);
      if (exists) {
        return prev.map((item) =>
          item.id === activity.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...activity, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="App">


      <section className="section image-section">
        <ImageSection />
      </section>

      

      <section className="section activities-video-section">
        <div className="activities-video-container">
          <div className="video-wrapper">
            <HeroVideo />
            <p><b>La fauna local és molt amigable!</b></p>
          </div>
          <div className="activities-wrapper">
            <section className="section music-section">
              <Musica />
            </section>
            <Activities onAdd={addToCart} />
            <Cart cart={cart} remove={removeFromCart} />
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}

export default App;
