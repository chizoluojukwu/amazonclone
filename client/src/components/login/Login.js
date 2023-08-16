import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"

import Input from "../input/Input";
import { login, register, GetUserDetail } from "../../store/actions/auth.js"

import "./Login.css"

const initialState = { email: '', password: '' }

const Login = () => {
    const dispatch = useDispatch()    
    const navigate = useNavigate();
    const [form, setForm] = useState(initialState);
    const [showPassword, setShowPassword] = useState(false)
    const signIn = async (e) => {
        e.preventDefault()
        dispatch(login(form, navigate))
        dispatch(GetUserDetail())
    }

    const signUp = (e) => {
        navigate("/register")
        // dispatch(register(form, navigate))        
    };

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleShowPassword = () => setShowPassword(prevPassword => !prevPassword)

    return (
        <div className="login">
            <Link to='/'>
                <img
                    className="login__logo"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png" alt="" />

            </Link>

            <div className="login__container">
                <h1>Sign In</h1>
                <form >
                    <h5>E-mail</h5>
                    <Input name='email' type='email' handleChange={handleChange} />

                    <h5>Password</h5>
                    <Input name='password' type={showPassword ? 'text' : 'password'} handleChange={handleChange} handleShowPassword={handleShowPassword} />
                    
                    <button type="button" onClick={signIn} className="login__signInButton">Sign In</button>
                </form>

                <p>By signing-in you agree to the AMAZON FAKE CLONE Conditions of Use & Sale. Please
                    see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.
                </p>

                <button className="login__registerButton" onClick={signUp}>Sign Up</button>

            </div>

        </div>
    );
}

export default Login;