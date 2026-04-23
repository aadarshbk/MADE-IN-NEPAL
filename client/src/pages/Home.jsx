import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { apiService } from "../services/api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch products on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsData = await apiService.getProducts();
        setProducts(productsData);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchCart = async () => {
      try {
        const cartData = await apiService.getCart();
        setCart(cartData);
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    };

    fetchProducts();
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    try {
      await apiService.addToCart(product);
      // Refresh cart after adding
      const updatedCart = await apiService.getCart();
      setCart(updatedCart);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      // Fallback: add locally if API fails
      setCart(prevCart => [...prevCart, product]);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await apiService.removeFromCart(productId);
      // Refresh cart after removing
      const updatedCart = await apiService.getCart();
      setCart(updatedCart);
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      // Fallback: remove locally if API fails
      setCart(prevCart => prevCart.filter(item => item.id !== productId));
    }
  };

  const clearCart = async () => {
    try {
      await apiService.clearCart();
      setCart([]);
    } catch (error) {
      console.error('Failed to clear cart:', error);
      // Fallback: clear locally if API fails
      setCart([]);
    }
  };

  const openCart = () => {
    setCartOpen(true);
  };

  const closeCart = () => {
    setCartOpen(false);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Loading Made In Nepal...</h2>
      </div>
    );
  }

  return (
    <div>
      <h2 className="sr-only">Made In Nepal — Authentic Nepali Food, Clothing and Handicrafts Store</h2>

      <Navbar cartCount={cart.length} onOpenCart={openCart} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-img">
          <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1400&q=75&auto=format&fit=crop" alt="Himalayas Nepal" loading="eager"/>
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
              <circle cx="70" cy="70" r="68" fill="#0d2b1a" stroke="#c9a84c" strokeWidth="2"/>
              <circle cx="70" cy="70" r="60" stroke="#c9a84c" strokeWidth=".6" strokeDasharray="3 3" fill="none"/>
              <polygon points="70,24 93,63 47,63" fill="#2d6e45"/>
              <polygon points="70,24 72,29 68,29" fill="white" opacity=".9"/>
              <polygon points="47,43 63,63 31,63" fill="#1a4a2e"/>
              <polygon points="47,43 49,48 45,48" fill="white" opacity=".8"/>
              <polygon points="93,44 109,63 77,63" fill="#1a4a2e"/>
              <polygon points="93,44 95,49 91,49" fill="white" opacity=".8"/>
              <rect x="31" y="63" width="78" height="17" fill="#082014"/>
            </svg>
          </div>
          <div className="hero-eyebrow">AUTHENTIC NEPALI</div>
          <h1 className="hero-title">Made in <em>Nepal</em> 🇳🇵</h1>
          <p className="hero-sub">Food • Clothing • Handicrafts • Khukuri</p>
          <button className="btn-gold">Shop Now</button>
        </div>
      </section>

      {/* PRODUCTS */}
      <h2 id="food">Products</h2>

      <div className="grid">
        {products && products.length > 0 ? products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        )) : (
          <p>No products available</p>
        )}
      </div>

      {/* CART */}
      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Cart ({cart.length})</h2>
          <button className="close-cart" onClick={closeCart}>×</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              Your cart is empty
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={i} className="cart-item">
                <div className="ci-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div>
                  <div className="ci-name">{item.name}</div>
                  <div className="ci-price">${item.price}</div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="subtotal-row">
              <span className="subtotal-label">Subtotal</span>
              <span className="subtotal-val">${cart.reduce((sum, item) => sum + item.price, 0)}</span>
            </div>
            <button className="checkout-btn">Checkout</button>
            <button className="continue-btn" onClick={clearCart}>Clear Cart</button>
          </div>
        )}
      </div>
      <div className={`cart-overlay-bg ${cartOpen ? 'open' : ''}`} onClick={closeCart}></div>
    </div>
  );
};

export default Home;