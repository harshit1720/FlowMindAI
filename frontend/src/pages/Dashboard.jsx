import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";




function Dashboard() {
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const navigate = useNavigate();


useEffect(() => {
   async function getProfile() {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            "http://localhost:5000/api/profile",
            {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "x-app-name": "FlowMindAI"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            localStorage.removeItem("token");
            navigate("/login");
            return;
        }

        setUser(data.user);

    } catch (error) {
        console.log("Error:", error);
        setError("Unable to load profile. Please try again.");
    } finally {
        setLoading(false);
    }
}

    getProfile();
}, []);


    function handleLogout() {
        localStorage.removeItem("token");

        window.location.href = "/login";
    }

   return (
    <div>
        <h1>Welcome to FlowMind AI Dashboard!</h1>
{loading ? (
    <p>Loading profile...</p>
) : error ? (
    <p>{error}</p>
) : user ? (
    <div>
        <h2>User Profile</h2>

        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
    </div>
) : null}
    </div>
);
}

export default Dashboard;