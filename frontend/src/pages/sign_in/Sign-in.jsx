import "./Sign-in.css"
import "./../background.css"
import InputObraznic from "../../pages/sign_up/input/input.jsx"
import emailImage from "../../assets/email.png"
import passwordImage from "../../assets/password.png"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function SignInPage() {
    const [rememberEmail, setRememberEmail] = useState("")
    const [rememberPassword, setRememberPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async () => {
        setErrorMessage("")

        if (!rememberEmail.trim() || !rememberPassword) {
            setErrorMessage("Completează emailul și parola.")
            return
        }

        setIsLoading(true)
        try {
            const response = await fetch("http://localhost:5500/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: rememberEmail,
                    password: rememberPassword,
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                setErrorMessage(data.message || "Autentificare eșuată.")
                return
            }

            localStorage.setItem("user", JSON.stringify(data.user))
            navigate("/profile")
        } catch (error) {
            console.error("Eroare la login:", error)
            setErrorMessage("Nu m-am putut conecta la server.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="page-background">
            <img src={turtleImage} className="turtle" alt="Turtle" />
            <img src={shadowImage} className="shadow" alt="Shadow" />
            <img src={selfieStickImage} className="selfie-stick" alt="Selfie stick" />

            <div className="signin-container">
                <div className="title-wrapper">
                    <p>
                        <span>Bine ai revenit</span>
                        <span>influencer IT!</span>
                    </p>
                </div>

                <div className="inputs-wrapper">
                    <InputObraznic
                        text={"email"}
                        image={emailImage}
                        setThing={setRememberEmail}
                    />
                    <InputObraznic
                        text={"password"}
                        image={passwordImage}
                        setThing={setRememberPassword}
                    />
                </div>

                <div className="button-wrapper">
                    <button
                        type="button"
                        onClick={handleLogin}
                        disabled={isLoading}
                    >
                        {isLoading ? "Se conectează..." : "Log in"}
                    </button>
                </div>

                {errorMessage && (
                    <p style={{ color: "red", textAlign: "center", marginTop: "8px" }}>
                        {errorMessage}
                    </p>
                )}

                <div className="forgot-password-wrapper">
                    <button
                        type="button"
                        className="forgot-password-btn"
                        onClick={() => navigate("/forgot-password")}
                    >
                        Forgot password
                    </button>
                </div>

                <div className="signup-wrapper">
                    <p className="signup-text">
                        No account? Press here to{" "}
                        <Link to="/sign-up" className="signup-link">
                            sign up
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </div>
    )
}