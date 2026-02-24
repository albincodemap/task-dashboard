import React, { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';
import "./Dashboard.css";

function Dashboard() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);

    const [name, setName] = useState('');
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {
            const response = await API.get('/auth/me');
            setProfile(response.data);
            setName(response.data.name || '');
            setLoading(false);

        } catch (err) {
            setError('Failed to load profile');
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError('Name cannot be empty');
            return;
        }

        try {
            setError(null);
            await API.put('/auth/me', { name });

            setMessage('Profile updated successfully');
            setEditMode(false);
            fetchProfile();

            setTimeout(() => setMessage(null), 3000);

        } catch (err) {
            setError('Failed to update profile');
        }
    }


    return (
        <>
            <Navbar />
            <div className='container mt-5' >
                {loading ? (
                    <h4 className='text-center text-secondary' >Loading Profile</h4>
                ) : (
                    <div className='card shadow p-4'>
                        <h3>Welcome, {profile?.name}</h3>

                        <p>
                            <strong>Email:</strong> {profile?.email}
                        </p>
                        {message && (
                            <div className='alert alert-success'>{message}</div>
                            )}

                            {error && (
                                <div className='alert alert-danger'>{error}</div>
                            )}

                            {editMode ? (
                                <form onSubmit={handleUpdate}>
                                    <div className='input-group mt-3' >
                                        <input type="text"
                                        className='form-control'
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        />
                                        <button className='btn btn-success' 
                                        type='submit' >Save
                                        </button>
                                        </div>
                                </form>
                            ) : (
                                <button className='btn btn-primary mt-3'
                                onClick={() => setEditMode(true)} >Edit Name
                                </button>
                            )}
                        
                    </div>
                )
                }
            </div>
        </>
        
    );
}

export default Dashboard;