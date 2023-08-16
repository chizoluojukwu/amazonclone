import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"
import PhoneInput from "react-phone-input-2"
import 'react-phone-input-2/lib/style.css'
import "./Register.css"

import Input from "../input/Input";
import { login, register, GetUserDetail } from "../../store/actions/auth.js"
import { TextField } from "@mui/material";
import { Phone } from "@mui/icons-material";


const initialState = {
    firstName: "",
    lastName: "",
    username: "",
    PhoneNumber: "",
    email: "",
    DOB: "",
    password: "",
    confirmPassword: ""
}

const Register = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [form, setForm] = useState(initialState);
    const [showPassword, setShowPassword] = useState(false)

    const signUp = (e) => {
        e.preventDefault();        
        dispatch(register(form, navigate));
        dispatch(GetUserDetail());
    };

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleShowPassword = () => setShowPassword(prevPassword => !prevPassword)
    const handleShowConfirmPassword = () => setShowPassword(prevPassword => !prevPassword)
    
    return (
        <div className="register">
            <Link to="/">
                <img
                    className="register_logo"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png" alt=""
                />
            </Link>

            <div className="register_container">
                <h1>Create an account</h1>
                <form>
                    <h5>First name</h5>
                    <Input name='firstName' type="text" handleChange={handleChange} />                    

                    <h5>Last name</h5>
                    <Input name='lastName' type="text" handleChange={handleChange} />
                    
                    <h5>Username</h5>
                    <Input name='username' type="text" handleChange={handleChange} />
                    
                    <h5>Phone Number</h5>
                    <PhoneInput 
                    inputProps= {{
                        name: "PhoneNumber",
                        required: true,                                                                        
                    }}                                                                                      
                    onChange={ (value, {}, e) => { handleChange(e) } }
                    autoFormat={true}
                    />                    

                    <h5>Date of birth</h5>
                    <Input name="DOB" type="date" handleChange={handleChange} />
                    
                    <h5>Email Address</h5>
                    <Input name="email" type="email" handleChange={handleChange} />
                    
                    <h5>Password</h5>
                    <Input name="password" type={showPassword ? 'text' : 'password'} handleChange={handleChange} handleShowPassword={handleShowPassword} />
                    
                    <h5>Confirm Password</h5>
                    <Input name="confirmPassword" type={showPassword ? 'text' : 'password'} handleChange={handleChange} handleShowPassword={handleShowConfirmPassword} />                
                    
                </form>
                <button className="registerButton" onClick={signUp}>Create your Account</button>
            </div>

        </div>
    );
}

export default Register;