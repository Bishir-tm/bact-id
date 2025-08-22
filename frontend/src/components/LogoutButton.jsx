// LogoutButton.js
import React from 'react';
import { useUser } from '../contexts/UserContext';
import Swal from 'sweetalert2'; // Add this line

const LogoutButton = () => {
  const { dispatch } = useUser();

  const handleLogout = () => {
    // You might want to make an API call to the backend to invalidate the token
    // or perform any other necessary cleanup

    // Clear the token from localStorage or your storage method
    localStorage.removeItem('token');

    // Dispatch a LOGOUT action
    dispatch({ type: 'LOGOUT' });

    Swal.fire({
      icon: 'success',
      title: 'Logout Successful',
      text: 'See You Soon !',
    });
  };

  return (
    <button onClick={handleLogout} className="btn btn-danger">
      Logout
    </button>
  );
};

export default LogoutButton;
