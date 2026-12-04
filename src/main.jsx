import ReactDom from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router';
import './global.css';

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter basename="/reactRouter-task">
    <App />
  </BrowserRouter>,
);
