
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

// Create Cart Context
const CartContext = createContext();

// Custom hook
export const useCart = () => {
  return useContext(CartContext);
};

// Get a consistent product ID
const getProductId = (product) => {
  return product.id || product._id;
};

// Get available stock
const getStock = (product) => {
  return Math.max(0, Number(product.stock) || 0);
};

// Cart Provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('shopsphere-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'shopsphere-cart',
      JSON.stringify(cart)
    );
  }, [cart]);

  // Add product with stock validation
  const addToCart = (product) => {
    const productId = getProductId(product);
    const availableStock = getStock(product);

    if (!productId || availableStock <= 0) {
      return false;
    }

    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => getProductId(item) === productId
      );

      if (existingProduct) {
        if (existingProduct.quantity >= availableStock) {
          return previousCart;
        }

        return previousCart.map((item) =>
          getProductId(item) === productId
            ? {
                ...item,
                stock: availableStock,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          id: productId,
          quantity: 1,
          stock: availableStock,
        },
      ];
    });

    return true;
  };

  // Increase quantity with stock validation
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) => {
        if (getProductId(item) !== id) {
          return item;
        }

        const availableStock = getStock(item);

        if (item.quantity >= availableStock) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      })
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          getProductId(item) === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => getProductId(item) !== id
      )
    );
  };

  // Clear entire cart after successful order
  const clearCart = () => {
    setCart([]);
  };

  // Calculate item count
  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  // Calculate total price
  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems: cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};