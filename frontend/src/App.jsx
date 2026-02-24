import React from "react";
import {Routes, Route, BrowserRouter} from 'react-router-dom';
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./utils/PrivateRoute";
import Tasks from "./pages/Tasks";

function App() {

  return (
    // <Router>
    
     <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/dashboard' element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />
      <Route path='/tasks' element={
        <PrivateRoute>
          <Tasks />
        </PrivateRoute>
      } />
     </Routes>
    //  </Router>
    
  );
}

export default App;








