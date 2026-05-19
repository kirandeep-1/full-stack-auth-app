import { useEffect, useState } from "react";

import API from "../services/authService";

function Profile() {

    const [message, setMessage] = useState("");

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setMessage(response.data.message);

            } catch (error) {

                setMessage(
                    error.response?.data?.message ||
                    "Unauthorized"
                );

            }

        };

        fetchProfile();

    }, []);

    return (

        <div style={{ padding: "20px" }}>

            <h1>Profile Page</h1>

            <h2>{message}</h2>

        </div>
    );
}

export default Profile;