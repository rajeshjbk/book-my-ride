import React, { useState } from "react";
import "./App.css";
import { jsPDF } from "jspdf";

function App() {
  const [name, setName] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [mob, setMob] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  function validateMob(num) {
    let b = false;
    for (let i = 0; i < num.length; i++) {
      if (num.charCodeAt(i) < 48 || num.charCodeAt(i) > 57) {
        b = true;
      }
    }

    setTimeout(() => {
      if (num.length < 11 && b == false) {
        setMob(num);
      } else {
        alert(
          "Mobile number cannot exceed 10 digits and it can only contains digits[0-9]"
        );
      }
    }, 300);
  }

  async function downloadTicket() {
    if (source == "" || destination == "") {
      alert("Souce and destination cannot be empty");
    } else if (source == destination) {
      alert("Source and destination cannot be same");
    } else if (
      source == "" ||
      destination == "" ||
      date == "" ||
      name == "" ||
      email == "" ||
      mob == "" ||
      age == ""
    ) {
      alert("Cannot book ticket with empty details");
    } else {
      const doc = new jsPDF();
      doc.text("BookMyRide", 90, 20);

      doc.text("Passenger Details", 30, 30);
      doc.text(`Name: ${name}`, 30, 40);
      doc.text(`Mobile: ${mob}`, 30, 50);
      doc.text(`Email: ${email}`, 30, 60);
      doc.text(`Age: ${age}`, 30, 70);

      doc.text("Journey Details", 30, 90);
      doc.text(`Source: ${source}`, 30, 100);
      doc.text(`Destination: ${destination}`, 30, 110);
      doc.text(`Date: ${date}`, 30, 120);

      doc.save("ticket.pdf");
    }
  }

  return (
    <>
      <div id="parent">
        <img src="logo.png" alt="" width="220" />
        <h2 id="fhead">Book your ticket</h2>

        <div id="source">
          <img
            src="https://as1.ftcdn.net/v2/jpg/05/07/63/10/1000_F_507631013_7fJBYdjz48iLKbzRz1AMLj5aeTJElY1t.jpg"
            alt=""
            width="60"
          />

          <select
            id="source-city"
            value={source}
            onChange={(event) => setSource(event.target.value)}
          >
            <option>Select source city</option>
            <option>Hyderabad</option>
            <option>Vizag</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>
        </div>

        <div id="destination">
          <img
            style={{ borderRadius: "80px" }}
            src="https://static2.bigstockphoto.com/2/9/3/large1500/392885594.jpg"
            alt=""
            width="60"
          />

          <select
            id="source-city"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <option>Select destination city</option>
            <option>Hyderabad</option>
            <option>Vizag</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>
        </div>

        <div id="date">
          <img src="schedule.png" alt="" width="60" />
          <input
            type="date"
            name=""
            id=""
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>

        <div id="personal">
          <h1>Enter your details</h1>

          <input
            className="inp"
            type="text"
            name=""
            id=""
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <input
            className="inp"
            type="number"
            placeholder="enter your mobile number"
            value={mob}
            onChange={(event) => validateMob(event.target.value)}
          />

          <input
            className="inp"
            type="email"
            placeholder="enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <input
            className="inp"
            type="number"
            placeholder="enter your age"
            value={age}
            onChange={(event) => setAge(event.target.value)}
          />
        </div>

        <br />
        <br />
        <button id="download-btn" onClick={downloadTicket}>
          Download Ticket
        </button>
      </div>
    </>
  );
}

export default App;
