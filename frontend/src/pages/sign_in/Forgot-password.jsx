import "./Forgot.css"
import "./../background.css"
import InputObraznic from "../../pages/sign_up/input/input.jsx"
import emailImage from "../../assets/email.png"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"

export default function ForgotPasswordPage() {
    const [rememberEmail, setRememberEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")

    const handleSend = async () => {
        if (!rememberEmail) {
            setStatusMessage("Te rog introdu o adresă de email.")
            return
        }

        setLoading(true)
        setStatusMessage("")

        try {
            const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: rememberEmail }),
            })

            const data = await response.json()

            if (response.ok) {
                setStatusMessage("Link-ul de resetare a fost trimis pe email!")
            } else {
                setStatusMessage(data.message || "A apărut o eroare.")
            }
        } catch (error) {
            console.error("Eroare la conectarea cu serverul:", error)
            setStatusMessage("Nu s-a putut contacta serverul.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page-background">
            <img src={turtleImage} className="turtle" alt="" />
            <img src={shadowImage} className="shadow" alt="" />
            <img src={selfieStickImage} className="selfie-stick" alt="" />

            <div className="forgot-container">
                <div className="title-wrapper">
                    <p>Forgot password</p>
                </div>

                <div className="inputs-wrapper">
                    <InputObraznic
                        text={'email'}
                        image={emailImage}
                        setThing={setRememberEmail}
                    />
                    {statusMessage && (
                        <p style={{ color: "white", fontSize: "14px", marginTop: "10px", textAlign: "center" }}>
                            {statusMessage}
                        </p>
                    )}
                </div>

                <div className="button-wrapper">
                    <button onClick={handleSend} disabled={loading}>
                        {loading ? "Sending..." : "Send"}
                    </button>
                </div>
            </div>
        </div>
    )
}