import { useEffect, useState } from 'react'
import Login from './pages/Login.jsx'
import Registration from './pages/Registration.jsx'
import Landing from './pages/Landing.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ApiDemo from './pages/ApiDemo.jsx'


function App() {
  const [page, setPage] = useState("registration");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // session restore on refresh
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.isLoggedIn) {
      setIsLoggedIn(true);
      setPage("dashboard"); // auto-redirect if logged in
    }
  }, []);

  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{ padding: "10px", backgroundColor: "#333", color: "white", marginBottom: "20px" }}>
        <button onClick={() => setPage("landing")} style={{ marginRight: "10px" }}>Landing</button>
        <button onClick={() => setPage("home")} style={{ marginRight: "10px" }}>Home</button>
        <button onClick={() => setPage("about")} style={{ marginRight: "10px" }}>About</button>
        <button onClick={() => setPage("contact")} style={{ marginRight: "10px" }}>Contact</button>
        <button onClick={() => setPage("api")} style={{ marginRight: "10px" }}>ApiDemo</button>
        {!isLoggedIn && <button onClick={() => setPage("login")} style={{ marginRight: "10px" }}>Login</button>}
        {!isLoggedIn && <button onClick={() => setPage("register")}>Register</button>}
      </nav>

      {page === "landing" && <Landing onNavigate={setPage} />}

      {page === "home" && <Home />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "api" && <ApiDemo />}
      {page === "register" && (
        <Registration onRegisterSuccesful={() => setPage("login")} />
      )}

      {page === "login" && (
        <Login
          onLogin={() => {
            setIsLoggedIn(true);
            localStorage.setItem("user", JSON.stringify({ isLoggedIn: true }));
            setPage("dashboard");
          }}
        />
      )}

      {/* 🔐 Protected Route */}
      {page === "dashboard" && (
        isLoggedIn ? (
          <Dashboard
            onLogout={() => {
              setIsLoggedIn(false);
              localStorage.removeItem("user");
              setPage("login");
            }}
          />
        ) : (
          <Login
            onLogin={() => {
              setIsLoggedIn(true);
              localStorage.setItem("user", JSON.stringify({ isLoggedIn: true }));
              setPage("dashboard");
            }}
          />
        )
      )}
    </div>
  );
}

export default App;