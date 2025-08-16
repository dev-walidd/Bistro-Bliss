import React from "react";
import Css from "./Information.module.css";
import { CiPhone, CiMail } from "react-icons/ci";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";
const Information = () => {
  return (
    <div>
      <div className={Css.parent}>
        <div className={Css.container}>
          <div className={Css.call}>
            <div className={Css.text}>
              <button>
                <CiPhone />
              </button>
              <p>+201017074259</p>
            </div>
            <div className={Css.text}>
              <button>
                <CiMail />
              </button>
              <p>mowaleed2002@gmail.com</p>
            </div>
          </div>
          <div className={Css.icons}>
          <Link to="https://www.facebook.com/fsagsdgs12?mibextid=ZbWKwL">
          <FaFacebookF />
            </Link>
            <Link to="https://github.com/walied101">
            <FaGithub />
            </Link>
            <Link to="https://www.linkedin.com/in/mohamed-waleed-904213307?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
            <FaLinkedinIn  />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Information;
