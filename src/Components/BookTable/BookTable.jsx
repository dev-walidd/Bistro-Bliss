import React, { useState } from "react";
import "./style.scss";
import "./MiddleWare.css";
import axios from "axios";
import toast from "react-hot-toast";

const BookTable = () => {
  const [getValue, setValue] = useState({
    date: "",
    time: "",
    username: "",
    phone: "",
    total: "",
    type: "users",
  });

  const sendData = async (values) => {
    try {
      const response = await axios.post(
        "https://apis-8gnd.onrender.com/booktable",
        values
      );
      if (response.data.status === "success") {
        toast.success(response.data.msg);
      } else {
        toast.error("This didn't work.");
      }
    } catch (err) {
      toast.error("An error occurred.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValue((prevValue) => ({
      ...prevValue,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = localStorage.getItem("type");
    const checkNumber = /^01[0125][0-9]{8}$/;
    const checkUserName = /^[A-Z][a-z]{3,10}$/;

    if (user === "users") {
      if (checkUserName.test(getValue.username)) {
        if (checkNumber.test(getValue.phone)) {
          sendData(getValue);
        } else {
          toast.error("You must enter a correct phone number");
        }
      } else {
        toast.error(
          "Username must contain no more than 8 characters, start with uppercase letters, and end with lowercase letters",
          {
            duration: 5000,
          }
        );
      }
    } else {
      toast.error("Please log in");
    }
  };

  return (
    <div>
      <div className="parent-booktable">
        <div className="container-booktable">
          <div className="card">
            <div className="text">
              <h3 className="h3">Book A Table</h3>
              <p className="p">
                We consider all the drivers of change gives you the components
                you need to change to create a truly happens.
              </p>
            </div>
          </div>
          <div className="card">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8503056.848182853!2d37.68948679995415!3d28.94871469212754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14fd844104b258a9%3A0xfddcb14b194be8e7!2z2YLYt9in2Lkg2LrYstmR2Kk!5e0!3m2!1sar!2seg!4v1709569529556!5m2!1sar!2seg"
            ></iframe>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="container-form">
              <div className="box-input">
                <div className="content-input">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={getValue.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="content-input">
                  <label htmlFor="time">Time</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={getValue.time}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="box-input">
                <div className="content-input">
                  <label htmlFor="name">Username</label>
                  <input
                    type="text"
                    id="name"
                    name="username"
                    value={getValue.username}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="content-input">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={getValue.phone}
                    onChange={handleChange}
                    placeholder="01xxxxxxxxx"
                  />
                </div>
              </div>
              <div className="box-input">
                <div className="content-input">
                  <label htmlFor="total">Total</label>
                  <input
                    type="text"
                    name="total"
                    id="total"
                    value={getValue.total}
                    onChange={handleChange}
                    placeholder="1 Person"
                  />
                </div>
              </div>
              <button type="submit">Book A Table</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookTable;
