const { createSlice } = require("@reduxjs/toolkit");

const initialState = {
  cart: [],
  // cart: [
  //   {
  //     id: 1,
  //     name: "Sample Item",
  //     price: 10.0,
  //     quantity: 1,
  //     brand: "Brand",
  //     totalPrice: 10.0,
  //     selectedColor: "default",
  //     selectedSize: 47,
  //     image: "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/Ralph_Sampson_Low.jpg",
  //   }
  // ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
    reducers: {
    addItem: (state, action) => {
      // payload = newItem
      state.cart.push(action.payload);
      // usage: onClick={() => dispatch(addItem(newItem))};
    },
    deleteItem: (state, action) => {
      // payload = itemId
      state.cart = state.cart.filter(item => item.id !== action.payload); 
      // usage: onClick={() => dispatch(deleteItem(itemId))}
    },
    increaseItemQuantity: (state, action) => {
      // payload = itemId
      const item = state.cart.find(item => item.id === action.payload);
      item.quantity ++;
      item.totalPrice = item.price * item.quantity;
      // usage: onClick={() => dispatch(increaseItemQuantity(itemId))}
    },
    decreaseItemQuantity: (state, action) => {
      // payload = itemId
      const item = state.cart.find(item => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity --;
        item.totalPrice = item.price * item.quantity;
      }
      // usage: onClick={() => dispatch(decreaseItemQuantity(itemId))}
    },
    clearCart: (state) => {
      state.cart = [];
      // usage: onClick={() => dispatch(clearCart())}

    } 
  },
}); 

export const {addItem, deleteItem, increaseItemQuantity, decreaseItemQuantity, clearCart} = cartSlice.actions;

export default cartSlice.reducer;


// The below functions are used within useSelector hook to read cart state

// Get all items in cart
export const getTotalCartQuantity =(state) => state.cart.cart.reduce((total, item) => total + item.quantity, 0)
// getTotalCartQuantity usage in component. (the below code is used to show total items in cart)
// const totalItems = useSelector(getTotalCartQuantity);


// Get total price of all items in cart
export const getTotalCartPrice =(state) => state.cart.cart.reduce((total, item) => total + item.price * item.quantity, 0)
// getTotalCartPrice usage in component. (the below code is used to show total price of items in cart)
// const totalPrice = useSelector(getTotalCartPrice);


// Get cart items
export const getCartItems =(state) => state.cart.cart;
// getCartItems usage in component. (the below code is used to list all items in cart)
// const cart = useSelector(getCartItems);


// Get quantity of a specific cart item by id
export const getCartItemQuantity = id => (state) => state.cart.cart.find(item => item.id === id)?.quantity ?? 0;
// getCartItemQuantity usage in component. (the below code is used to check if an item is already in cart)
// const currentQuantity = useSelector(getCartItemQuantity(id));
// const isInCart = currentQuantity > 0;

