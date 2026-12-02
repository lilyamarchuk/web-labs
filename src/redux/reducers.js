import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  CHANGE_CART_COLOR,
  CLEAR_CART,
} from "./actions";

function loadCart() {
  try {
    var saved = localStorage.getItem("cart");
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {}
  return [];
}

var initialState = {
  items: loadCart(),
};

function cartReducer(state, action) {
  if (typeof state === "undefined") {
    state = initialState;
  }

  var nextItems = state.items;

  switch (action.type) {
    case ADD_TO_CART: {
      var incoming = action.payload;
      var existingIndex = state.items.findIndex(function (item) {
        return item.id === incoming.id && item.color === incoming.color;
      });

      if (existingIndex !== -1) {
        nextItems = state.items.map(function (item, index) {
          if (index === existingIndex) {
            return Object.assign({}, item, {
              quantity: item.quantity + incoming.quantity,
            });
          }
          return item;
        });
      } else {
        nextItems = state.items.concat([
          Object.assign({}, incoming, {
            cartItemId: incoming.id + "-" + incoming.color + "-" + Date.now(),
          }),
        ]);
      }
      break;
    }

    case REMOVE_FROM_CART:
      nextItems = state.items.filter(function (item) {
        return item.cartItemId !== action.payload;
      });
      break;

    case INCREASE_QUANTITY:
      nextItems = state.items.map(function (item) {
        if (item.cartItemId === action.payload) {
          return Object.assign({}, item, { quantity: item.quantity + 1 });
        }
        return item;
      });
      break;

    case DECREASE_QUANTITY:
      nextItems = state.items.map(function (item) {
        if (item.cartItemId === action.payload) {
          var nextQty = item.quantity - 1;
          return Object.assign({}, item, {
            quantity: nextQty < 1 ? 1 : nextQty,
          });
        }
        return item;
      });
      break;

    case CHANGE_CART_COLOR:
      nextItems = state.items.map(function (item) {
        if (item.cartItemId === action.payload.cartItemId) {
          return Object.assign({}, item, { color: action.payload.color });
        }
        return item;
      });
      break;

    case CLEAR_CART:
      nextItems = [];
      break;

    default:
      return state;
  }

  try {
    localStorage.setItem("cart", JSON.stringify(nextItems));
  } catch (e) {}

  return { items: nextItems };
}

export default cartReducer;
