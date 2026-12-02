export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREASE_QUANTITY = "INCREASE_QUANTITY";
export const DECREASE_QUANTITY = "DECREASE_QUANTITY";
export const CHANGE_CART_COLOR = "CHANGE_CART_COLOR";
export const CLEAR_CART = "CLEAR_CART";

export function addToCart(item) {
  return {
    type: ADD_TO_CART,
    payload: item,
  };
}

export function removeFromCart(cartItemId) {
  return {
    type: REMOVE_FROM_CART,
    payload: cartItemId,
  };
}

export function increaseQuantity(cartItemId) {
  return {
    type: INCREASE_QUANTITY,
    payload: cartItemId,
  };
}

export function decreaseQuantity(cartItemId) {
  return {
    type: DECREASE_QUANTITY,
    payload: cartItemId,
  };
}

export function changeCartColor(cartItemId, color) {
  return {
    type: CHANGE_CART_COLOR,
    payload: { cartItemId: cartItemId, color: color },
  };
}

export function clearCart() {
  return {
    type: CLEAR_CART,
  };
}
