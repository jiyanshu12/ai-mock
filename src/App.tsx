import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import InterviewSelect from "./pages/InterviewSelect";
import Interview from "./pages/Interview";
import Feedback from "./pages/Feedback";
import FinalFeedback from "./pages/FinalFeedback";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";

import Footer from "./components/Footer";

/* 🔥 AUTH CHECK FUNCTION */
const isLoggedIn = () => {
  const token = localStorage.getItem("token");
  return token && token !== "undefined" && token !== "null" && token.length > 20;
};

/* 🔥 PROTECTED ROUTE */
const ProtectedRoute = ({ children }: any) => {
  return isLoggedIn() ? children : <Navigate to="/login" />;
};

/* 🔥 ADMIN ROUTE */
const AdminRoute = ({ children }: any) => {
  const role = localStorage.getItem("role");
  return isLoggedIn() && role === "admin"
    ? children
    : <Navigate to="/login" />;
};

/* 🔥 LAYOUT */
function Layout() {
  const location = useLocation();

  const hideFooter =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      <Routes>

        {/* 🔓 PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔒 PROTECTED */}
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/interviews" element={
          <ProtectedRoute>
            <InterviewSelect />
          </ProtectedRoute>
        } />

        <Route path="/interview" element={
          <ProtectedRoute>
            <Interview />
          </ProtectedRoute>
        } />

        <Route path="/feedback" element={
          <ProtectedRoute>
            <Feedback />
          </ProtectedRoute>
        } />

        <Route path="/final-feedback" element={
          <ProtectedRoute>
            <FinalFeedback />
          </ProtectedRoute>
        } />

        {/* 🔒 ADMIN */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        {/* 🔓 PUBLIC */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* 🔥 DEFAULT REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

      {/* FOOTER */}
      {!hideFooter && <Footer />}
    </>
  );
}

/* 🔥 MAIN APP */
export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
