
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isFormFilled =
        email.trim() !== "" && password.trim() !== "";

    async function handleLogin(e) {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-app-name": "FlowMindAI"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            const profileResponse = await fetch(
                "http://localhost:5000/api/profile",
                {
                    headers: {
                        "Authorization": `Bearer ${data.token}`,
                        "x-app-name": "FlowMindAI"
                    }
                }
            );

            const profileData = await profileResponse.json();

            if (!profileResponse.ok) {
                alert("Profile verification failed");
                return;
            }

            localStorage.setItem("token", data.token);

            console.log("Profile:", profileData);

            navigate("/dashboard");

        } catch (error) {
            console.log("Error:", error);
            alert("Server connection failed");
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h1>FlowMind AI</h1>
                <p>Welcome back! Login to continue.</p>

                <form onSubmit={handleLogin}>

                    <div className="input-section">

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    {isFormFilled && (
                        <button type="submit" key="login-button">
                            Login
                        </button>
                    )}

                </form>

            </div>
        </div>
    );
}

export default Login;
