import React, { useState } from "react";
import Css from "./Register.module.css";
import { CgMail } from "react-icons/cg";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaRegUser, FaRegUserCircle } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [ChangeValue, SetChangeValue] = useState({
    username: "",
    email: "",
    passowrd: "",
  });

  const Navigate = useNavigate();

  const URLRegister = async (ValueInput) => {
    try {
      await axios
        .post("https://apis-8gnd.onrender.com/register", ValueInput)
        .then((e) => {
          if (e.data.msg !== undefined) {
            toast.success(e.data.msg);
            setTimeout(() => {
              Navigate("/login");
            }, 800);
          }
          if (e.data.error !== null) {
            toast.error(e.data.error);
          }
        });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    URLRegister(ChangeValue);  
  };

  const handleChange = (e) => {
    const UpdateData = { ...ChangeValue };
    UpdateData[e.target.name] = e.target.value;
    SetChangeValue({ ...UpdateData });
  };

  return (
    <div>
      <div className={Css.parent}>
        <form onSubmit={handleSubmit}>
          <div className={Css.logo}>
            <Link>
              <FaRegUserCircle />
            </Link>
          </div>
          <div className={Css.logo}>
            <h3>Create Account</h3>
          </div>
          <div className={Css.login}>
            <label htmlFor="username">
              <FaRegUser />
            </label>
            <input
              type="text"
              id="username"
              name="username"
              onChange={handleChange}
              placeholder="UserName"
            />
          </div>
          <div className={Css.login}>
            <label htmlFor="email">
              <CgMail />
            </label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={handleChange}
              placeholder="Address your email"
            />
          </div>
          <div className={Css.login}>
            <label htmlFor="password">
              <RiLockPasswordLine />
            </label>
            <input
              type="password"
              name="passowrd"
              onChange={handleChange}
              id="password"
              placeholder="Passowrd"
            />
          </div>
          <div className={Css.create}>
            <Link to="/login">Already have an account?</Link>
          </div>
          <button type="submit"> Create</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
