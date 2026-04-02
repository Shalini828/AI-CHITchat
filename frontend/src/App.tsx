import Header from "./components/shared/Header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Chat from "./pages/Chat";
import { useAuth } from "./context/context";
import ProtectedRoute from "./components/shared/ProtectedRoute";

import styles from "./App.module.css";
function App() {
  const auth = useAuth();

  let routes;

  if (auth?.isLoggedIn) {
    routes = (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
      </Routes>
    );
  } else {
    routes = (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/chat" element={<Chat />} /> 
      </Routes>
    );
  }

  return (
    <div>
      <Header />
      <main className={styles.routes}>{routes}</main>
    </div>
  );
}

export default App;
