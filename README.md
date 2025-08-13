# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Backend quickstart

1. Create `ecommerce-backend/.env` based on the following:

```
MONGO_URI=mongodb://127.0.0.1:27017/my_ecommerce
JWT_SECRET=replace_me_with_a_long_random_string
PORT=5000
```

2. Install and run backend:

```
cd ecommerce-backend
npm install
npm run dev
```

3. Frontend expects API at `http://localhost:5000/api`.

Health check: GET http://localhost:5000/api/health should return `{ ok: true }`.
