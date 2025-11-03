import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {

    const {isAuthenticated, logout} = useContext(AuthContext);

    return (
        <nav className='navbar'>
            <Link to='/' className='nav-logo'>E-Catalog</Link>
            <div className='nav-links'>
                {isAuthenticated? (
                    <>
                        <Link to='/wishlist'>My Wishlist</Link>
                        <button onClick={logout} className='nav-button'>Logout</button>
                        <Link to='/profile' className='nav-profile-icon'><FaUserCircle /></Link>
                    </>
                ) : (
                    <>
                        <Link to='/login'>Login</Link>
                        <Link to='/register'>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;