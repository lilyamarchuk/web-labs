# Lab 10 — Redux Cart

Кошик на Redux.

## Що зроблено
- src/redux/actions.js — addToCart, remove, increase, decrease, clear
- src/redux/reducers.js — cartReducer
- src/redux/store.js — store
- useDispatch / useSelector
- Item: Add to cart
- Cart (/cart): список, +/-, Remove, total
- лічильник у Navigation

## Запуск

Термінал 1:
cd backend
node server.js

Термінал 2:
npm install
npm start

## Потік
1. Catalog → Item → Add to cart
2. Cart — товари з Redux store
3. + / - / Remove через actions
