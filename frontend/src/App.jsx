import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'


import Navbar from './utils/Navbar.jsx'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import SignInPage from './pages/Sign_in/Sign-in.jsx'
import ForgotPass from './pages/Sign_in/Forgot-password.jsx'
import Profile from './pages/Profile/ProfilePage.jsx'
import Adaugare_Vlog from './pages/Adaugare_Vlog/Adaugare_Vlog.jsx'
import Search from './pages/Search/Search.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Navbar />

        <Routes>
          <Route path="/" element={<SignInPage />} />
          <Route path="/search" element={<Search />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Adaugare_Vlog" element={<Adaugare_Vlog />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App