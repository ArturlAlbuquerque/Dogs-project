import ReactDom from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router';
import { UserStorage } from '../UserContext.jsx';

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter basename="/Dogs-project">
    <UserStorage>
      <App />
    </UserStorage>
  </BrowserRouter>,
);
