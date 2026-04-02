import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import bot2 from "/page-photos/robot-2.png";

import PageImage from "../components/auth/PageImage";
import FormLabel from "../components/auth/FormLabel";
import Button from "../components/shared/Button";

import axios from "axios";
axios.defaults.baseURL = "http://localhost:5001/api";
axios.defaults.withCredentials = true;

import { useAuth } from "../context/context";

import styles from "./AuthForm.module.css"; // 🔥 create this file

const Login = () => {
  const [buttonName, setButtonName] = useState("Login");
  const navigate = useNavigate();
  const auth = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      setButtonName("Loading...");
      toast.loading("Signing in..", { id: "login" });

      await auth?.login(email, password);

      toast.success("Signed in successfully", { id: "login" });
      setButtonName("Login");

      navigate("/chat");
    } catch (error: any) {
      setButtonName("Login");
      toast.error(error.message, { id: "login" });
    }
  };

  return (
    <div className={styles.container}>
      {/* LEFT SIDE IMAGE */}
      <div className={styles.left}>
        <PageImage src={bot2} alt="login bot" />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className={styles.right}>
        <div className={styles.formBox}>
          <h2>Welcome Back 👋</h2>

          <form onSubmit={handleSubmit}>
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

            <Button buttonLabel={buttonName} type="submit" />
          </form>

          <p>
            Don't have an account?{" "}
            <Link to="/signup">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;