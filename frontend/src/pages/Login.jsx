import React, { useState, useEffect } from 'react';
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';


function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post('/auth/login', { email, password });

            const { token } = response.data;

            localStorage.setItem('token', token);

            navigate('/dashboard');
        } catch (error) {
            console.error(error.response?.data?.message || 'Login failed');
        }
        
    };

    return(
        <div className='login-container d-flex justify-content-center align-items-center' >
            <div className='card shadow p-4 login-card' >
                <h3 className='text-center mb-4 text-primary' >Login</h3>

                <form onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        
                        <input 
                        type="email"
                        className='form-control'
                        placeholder='Enter Email'
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                        required />
                        </div>

                        <div className='mb-3'>
                            
                            <input 
                            type="password"
                            className='form-control'
                            placeholder='Enter Password'
                            value={password}
                            onChange={(e)=> setPassword(e.target.value)}
                            required
                             />
                            </div>

                        <button type='submit' className='btn btn-primary w-100'>Login</button>
                        <p className='text-center mt-3' >Don't have an account?
                            <Link to="/register">Register</Link>
                        </p>
                </form>
            </div>
        </div>
    );
}

export default Login;


