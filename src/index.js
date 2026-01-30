import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { GlobalContext } from './GlobalContext/GlobalContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
export const backendUrl = 'http://localhost:4001'
root.render(
  <>
  <GlobalContext>
    <App />
  </GlobalContext>
  </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
