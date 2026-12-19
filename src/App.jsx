import React from 'react';
import { Route, Routes } from 'react-router';
import './Global.css';
import Header from './Components/Header';
import Home from './Components/Home.jsx';
import Footer from './Components/Footer';
import Login from './Components/Login/Login';
import User from './Components/User/User.jsx';
import ProtectedRoute from './Components/Helper/ProtectedRoute.jsx';

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="login/*" element={<Login />} />
        <Route
          path="conta/*"
          element={
            <ProtectedRoute>
              <User />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
