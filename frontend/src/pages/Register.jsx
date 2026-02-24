import React, { useEffect, useState } from "react";
import "./Register.css";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const handleSubmit = async (e) => {
        
        e.preventDefault();

        try {
            const response = await API.post('/auth/register',
                 { name, email, password }
                );
                console.log('Registration successful:', response.data);

                navigate('/');
        } catch (error) {
            console.error(
                error.response?.data?.message || 'Registration failed'
            );
        }
    };

    return (

            <div className="container mt-5" >
                <h2 className="mb-4" >Register</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                       
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3" >
                        
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3" >
                        
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success w-100" >Register</button>

                </form>
            </div>
        
    );

}

export default Register;




