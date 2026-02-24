import React from 'react';
import { Link , useNavigate} from 'react-router-dom';
import Tasks from '../pages/Tasks';

function Navbar () {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    }


    return (
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark' >
            <div className='container'> 
                <Link className='navbar-brand' to="/dashboard" >MERN Stack
                </Link>

                <div className='collapse navbar-collapse' >
                    <ul className='navbar-nav me-auto'>
                        <li className='nav-item'>
                            <Link className='nav-link' to='/dashboard'>Dashboard</Link>
                        </li>

                        <li className='nav-item'>
                            <Link className='nav-link' to='/tasks'>Tasks</Link>
                        </li>
                    </ul>

                <button className='btn btn-outline-light'
                onClick={handleLogout} 
                >Logout
                </button>
                </div>
            </div>

        </nav>
    );
}

export default Navbar;
