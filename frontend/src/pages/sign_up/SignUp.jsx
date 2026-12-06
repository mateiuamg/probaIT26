import "./Sign_Up.css";
import "./../background.css";
import InputObraznic from "./input/input.jsx";
import nameImage from "../../assets/name.png";
import phoneImage from "../../assets/phone.png";
import emailImage from "../../assets/email.png";
import passwordImage from "../../assets/password.png";
import turtleImage from "../../assets/turttle.png";
import shadowImage from "../../assets/mirror.png";
import selfieStickImage from "../../assets/selfiestick.png";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUpPage() {
  const [rememberName, setRememberName] = useState("");
  const [rememberPhon, setRememberPhon] = useState("");
  const [rememberEmail, setRememberEmail] = useState("");
  const [rememberPassword, setRememberPassword] = useState("");
  const [rememberConfirmPassword, setRememberConfirmPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async () => {
    setStatusMessage("");

    if (rememberPassword !== rememberConfirmPassword) {
      setStatusMessage("Parolele nu coincid.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:5500/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: rememberName,
          telephone: rememberPhon,
          email: rememberEmail,
          password: rememberPassword,
          confirmPassword: rememberConfirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.message || "Eroare la înregistrare.");
        return;
      }

      setStatusMessage("Cont creat! Bine ai venit.");
    } catch (error) {
      setStatusMessage("Nu m-am putut conecta la server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-background">
      <img src={turtleImage} className="turtle" alt="" />
      <img src={shadowImage} className="shadow" alt="" />
      <img src={selfieStickImage} className="selfie-stick" alt="" />

      <div className="signup-container">
        <div className="title-wrapper">
          <p>Pregatit sa devii influencer IT?</p>
        </div>

        <div className="inputs-wrapper">
          <InputObraznic text={"full name"} image={nameImage} setThing={setRememberName} />
          <InputObraznic text={"telephone"} image={phoneImage} setThing={setRememberPhon} />
          <InputObraznic text={"email"} image={emailImage} setThing={setRememberEmail} />
          <InputObraznic text={"password"} image={passwordImage} setThing={setRememberPassword} />
          <InputObraznic
            text={"confirm password"}
            image={passwordImage}
            setThing={setRememberConfirmPassword}
          />
        </div>

        <div className="button-wrapper">
          <button type="button" onClick={handleSignUp} disabled={isSubmitting}>
            {isSubmitting ? "Se trimite..." : "Sign Up"}
          </button>
        </div>

        {statusMessage && <p className="status-message">{statusMessage}</p>}

        <div className="signin-redirect-wrapper">
          <p className="signin-redirect-text">
            Ai deja cont?{" "}
            <Link to="/sign-in" className="signin-redirect-link">
              Conectează-te
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}