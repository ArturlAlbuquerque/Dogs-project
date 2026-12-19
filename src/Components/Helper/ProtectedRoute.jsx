import React from 'react';
import { UserContext } from '../../../UserContext';
import { Navigate } from 'react-router';

const ProtectedRoute = ({ children }) => {
  const { login } = React.use(UserContext);

  return login ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
