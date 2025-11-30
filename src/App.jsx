import './App.css';
import './components/admin/Admin.css';
import { TestsProvider } from './context/TestsContext';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Assessments from './pages/Assessments';
import Results from './pages/Results';
import Careers from './pages/Careers';
import Admin from './pages/Admin';
import Dashboard from './pages/Dashboard';
import NavigationBar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Recommendations from './pages/Recommendations';
import AdminDashboard from './components/admin/AdminDashboard';
import ManageTests from './components/admin/ManageTests';
import Students from './components/admin/Students';
import Analytics from './components/admin/Analytics';
import Settings from './components/admin/Settings';

function App() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <>
      <TestsProvider>
      <Router>
        <NavigationBar />
        <main className="main-content container mt-4">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Student Routes */}
            <Route
              path="/dashboard"
              element={user && user.role !== "admin" ? <Dashboard /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />
            <Route
              path="/assessments"
              element={user && user.role !== "admin" ? <Assessments /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />
            <Route
              path="/results"
              element={user && user.role !== "admin" ? <Results /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />
            <Route
              path="/recommendations"
              element={user && user.role !== "admin" ? <Recommendations /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />
            <Route
              path="/profile"
              element={user && user.role !== "admin" ? <Profile /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />
            <Route
              path="/careers"
              element={user && user.role !== "admin" ? <Careers /> : <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />}
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                user && user.role === "admin" ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/admin/tests"
              element={
                user && user.role === "admin" ? (
                  <ManageTests />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/admin/students"
              element={
                user && user.role === "admin" ? (
                  <Students />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/admin/analytics"
              element={
                user && user.role === "admin" ? (
                  <Analytics />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/admin/settings"
              element={
                user && user.role === "admin" ? (
                  <Settings />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </Router>
      </TestsProvider>
    </>
  );
}

export default App;