import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    // Handle Input Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Handle Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.email || !formData.password) {
            return setMessage(
                "Email and Password are required"
            );
        }

        try {

            const response = await API.post(
                "/login",
                formData
            );

            // Store token
            localStorage.setItem(
                "token",
                response.data.token
            );

            setMessage(response.data.message);

            // Redirect to profile
            setTimeout(() => {
                navigate("/profile");
            }, 1500);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

            <p>{message}</p>

        </div>
    );
}

export default Login;