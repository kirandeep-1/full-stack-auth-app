import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    // Handle Input Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Handle Form Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        // Validation
        if (
            !formData.name ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            return setMessage("All fields are required");
        }

        if (formData.password.length < 6) {
            return setMessage(
                "Password must be at least 6 characters"
            );
        }

        if (formData.password !== formData.confirmPassword) {
            return setMessage("Passwords do not match");
        }

        try {

            const response = await API.post(
                "/register",
                formData
            );

            setMessage(response.data.message);

            // Redirect after success
            setTimeout(() => {
                navigate("/login");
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

            <h1>Register</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <br /><br />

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

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

            <p>{message}</p>

        </div>
    );
}

export default Register;