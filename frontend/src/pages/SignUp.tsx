import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import bot2 from "/page-photos/robot-2.png";

import PageImage from "../components/auth/PageImage";
import FormLabel from "../components/auth/FormLabel";
import Button from "../components/shared/Button";

import { useAuth } from "../context/context";

import axios from "axios";
import toast from "react-hot-toast";

import styles from "./AuthForm.module.css"; // 🔥 SAME CSS as login

axios.defaults.baseURL = "http://localhost:5001/api";
axios.defaults.withCredentials = true;

const Signup = () => {
  const [buttonName, setButtonName] = useState("Sign Up");
  const navigate = useNavigate();
  const auth = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    // ✅ Basic validation
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setButtonName("Loading...");
      toast.loading("Signing up...", { id: "signup" });

      await auth?.signup(username, email, password);

      toast.success("Account created successfully", { id: "signup" });
      setButtonName("Sign Up");

      navigate("/login");
    } catch (error: any) {
      setButtonName("Sign Up");
      toast.error(error.message, { id: "signup" });
    }
  };

  return (
    <div className={styles.container}>
      {/* LEFT SIDE IMAGE */}
      <div className={styles.left}>
        <PageImage src={bot2} alt="signup bot" className="" />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className={styles.right}>
        <div className={styles.formBox}>
          <h2>Create Account 🚀</h2>

          <form onSubmit={handleSubmit}>
            <FormLabel
              htmlFor="username"
              id="username"
              name="username"
              type="text"
              required={true}
              maxLength={25}
              minLength={2}
              label="Your Name"
              onChange={() => {}}
              inputPH="John Doe"
            />

            <FormLabel
              htmlFor="email"
              id="email"
              name="email"
              type="text"
              required={true}
              maxLength={30}
              minLength={5}
              label="E-Mail"
              onChange={() => {}}
              inputPH="name@example.com"
            />

            <FormLabel
              htmlFor="password"
              id="password"
              name="password"
              type="password"
              required={true}
              maxLength={16}
              minLength={8}
              label="Password"
              onChange={() => {}}
              inputPH="Password"
            />

            <FormLabel
              htmlFor="confirm-password"
              id="confirm-password"
              name="confirm-password"
              type="password"
              required={true}
              maxLength={16}
              minLength={8}
              label="Confirm Password"
              onChange={() => {}}
              inputPH="Confirm Password"
            />

            <Button buttonLabel={buttonName} type="submit" />
          </form>

          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;