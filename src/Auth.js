import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./firebase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("✅ Signed up!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("✅ Logged in!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    alert("👋 Logged out");
  };

  return (
    // <div className="container my-5 p-4 border rounded bg-light ">
    <div className="container my-5 p-4 rounded border border-dark bg-light">
      <h2 className="mb-3 text-center">Authentication</h2>
      
      <input
        type="email"
        className="form-control mb-2"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-primary me-2" onClick={handleSignup}>
        Sign Up
      </button>
      <button className="btn btn-success me-2" onClick={handleLogin}>
        Log In
      </button>
      <button className="btn btn-danger" onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
}
