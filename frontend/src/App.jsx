import React, { useState, useContext } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './components/Home';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import BacteriaItem from './components/BacteriaItem';
import Footer from './components/Footer';
import Page404 from './components/Page404';
import { bacteriaArray } from './bacteriaArray';
import Bacteria from './components/Bacteria';
import BactIdForm from './components/BactIdForm';
import "./app.css";
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import { useUser } from './contexts/UserContext';

const App = () => {
  const [searchInput, setSearchInput] = useState('');
  const [searchOptions, setSearchOptions] = useState(bacteriaArray);
  const { state: { user } } = useUser();

  // when a user types into the search box
  function handleSearch(event) {   
    const input = event.target.value;
    setSearchInput(input);

    const filteredSearchOptions = bacteriaArray.filter((option) => {
      return option.toLowerCase().includes(input.toLowerCase());
    });

    setSearchOptions(filteredSearchOptions);
  }

  // Check if the user is logged in
  const userIsLoggedIn = user !== null; // Adjust this based on your UserContext logic

  return (
    <div style={{minHeight: '100vh'}}>
      <div>
        <Nav searchInput={searchInput} handleSearch={handleSearch} searchOptions={searchOptions} />
      </div>
      <Routes>
        <Route path='/' element={userIsLoggedIn ? <Home /> : <LoginForm />} />
        <Route path='/getAllBacteria'  element={userIsLoggedIn ? <Bacteria /> : <LoginForm />} />
        <Route path='/biochemicalTest'  element={userIsLoggedIn ? <BactIdForm /> : <LoginForm />} />
        <Route path='/bacteria/:name'  element={userIsLoggedIn ? <BacteriaItem /> : <LoginForm />} />
        <Route path='/signup'  element={<SignupForm /> } />
        <Route path='/login'  element={userIsLoggedIn ? <LoginForm /> : <LoginForm />} />
        <Route path='*'  element={<Page404  />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
