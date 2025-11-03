import { useContext, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const LoginPage = () => {
    const [formData, setFormData] = useState ({
        email: '',
        password: '',
    });

    const navigate = useNavigate();
    const {login} = useContext(AuthContext);

    const {email, password} = formData;

    const onChange = (e) => 
        setFormData({...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/users/login', formData);
            console.log(res.data);

            login(res.data.token);
            navigate('/');
        } catch (err) {
            console.error(err.response.data);
            alert('Invalid credentials');
        }
    };

    return (
        <div className='auth-container'>
            <h1>Login</h1>
            <form onSubmit={onSubmit} className='auth-form'>
                <input 
                    type='email'
                    placeholder='Email Address'
                    name='email'
                    value={email}
                    onChange={onChange}
                    required
                />
                <input 
                    type='password'
                    placeholder='Password'
                    name='password'
                    value={password}
                    onChange={onChange}
                    minLength='6'
                    required
                />
                <button type='submit'>Login</button>
            </form>
        </div>
    );
};

export default LoginPage;