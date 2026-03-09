import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layout/MainLayout.jsx'
import Home from '../pages/Home.jsx'
import Courses from '../pages/Courses.jsx'
import CourseDetails from '../pages/CourseDetails.jsx'
import Quiz from '../pages/Quiz.jsx'
import Payment from '../pages/Payment.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import EditProfile from '../pages/EditProfile.jsx'
import About from '../pages/About.jsx'
import Contact from '../pages/Contact.jsx'
import ForgotPassword from '../pages/ForgotPassword.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/quiz/:subject" element={<Quiz />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
