import { createContext, useContext, useMemo, useReducer } from 'react';

const CartContext = createContext();

const initialState = {
  items: [],
  deliveryType: 'pickup',
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case 'SET_DELIVERY_TYPE':
      return { ...state, deliveryType: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const value = useMemo(() => ({
    ...state,
    addItem: (payload) => dispatch({ type: 'ADD_ITEM', payload }),
    updateItem: (payload) => dispatch({ type: 'UPDATE_ITEM', payload }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
    setDeliveryType: (type) => dispatch({ type: 'SET_DELIVERY_TYPE', payload: type }),
    resetCart: () => dispatch({ type: 'RESET' }),
  }), [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
