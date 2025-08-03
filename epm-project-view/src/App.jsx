import { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import UpdateEmployee from './components/UpdateEmployee';
import Login from './components/Login';
import About from './components/About';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  //initialize from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('isLoggedIn');
    return saved === 'true';
  });

  // keep in sync
  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
  }, [isLoggedIn]);

  // login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  //main app UI
  return (
    <div className="min-h-screen bg-[url('/image4.avif')] bg-cover bg-center bg-fixed text-white">
      <div className="backdrop-brightness-50 min-h-screen">
        <BrowserRouter>
          <Navbar onLogout={() => setIsLoggedIn(false)} />
          <Routes>
            <Route index element={<EmployeeList />} />
            <Route path="/" element={<EmployeeList />} />
            <Route path="/about" element={<About />} />
            <Route path="/addEmployee" element={<AddEmployee />} />
            <Route path="/editEmployee/:id" element={<UpdateEmployee />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
