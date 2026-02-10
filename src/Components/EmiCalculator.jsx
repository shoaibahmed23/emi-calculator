import React, { useEffect, useState } from "react";
import "./EmiCalculator.css";
import { calculateDetails, intrest } from "./CalculateDetails";
const EmiCalculator = () => {
  const [amount, setAmount] = useState("");
  const [per, setPer] = useState("");
  const [month, setMonth] = useState("");
  const [result, setResult] = useState(0);
  const [intrs, setIntrs] = useState(null);


  const reset = () =>{
    setIntrs(0);
    setResult(0);
    setMonth("");
    setAmount("");
    setPer("");
  }
  const calc = () => {
    const ty = pro(amount, per, month);
    setResult(ty);

    const intt = intrest(per,amount);

    setIntrs(intt)

  };

  function pro(amnt, pr, mn) {
    if( amount === "") return alert("Please Enter Amount");
    const newPr = (parseInt(amnt) * parseInt(pr)) / 100;
    const finalamnt = newPr + parseInt(amnt);
    const fnl = finalamnt / parseInt(mn);

    return fnl;
  }

  return (
    <div className="Outer_div">
      <h2>Loan Emi-Calculator</h2>

      <p>Loan Amount Rupee(₹) : </p>
      <input
        className="inpt"
        onChange={(e) => setAmount(e.target.value)}
        type="number"
        value={amount}
        placeholder="Enter amount"
      />

      <p>Intrest Rate (% Per Year) : </p>
      <input
        className="inpt"
        onChange={(e) => setPer(e.target.value)}
        type="number"
        value={per}
        placeholder="Intrest Rate"
      />

      <p>Loan Tenure (Months) : </p>
      <input
        className="inpt"
        onChange={(e) => setMonth(e.target.value)}
        type="number"
        value={month}
        placeholder="Months"
      />

      <p>
        <strong>Emi will be :</strong>{" "}
        <span style={{ color: "green" }}> ₹ {result} Per Moths /- </span>
      </p>
      
      <p>
        <strong>Intrest will be :</strong>{" "}
        <span style={{ color: "green" }}> ₹ {intrs} Per Annum /- </span>
      </p>

      <button className="Done_btn" onClick={calc}>
        Calculate EMI
      </button>
      <button className="Done_btn" onClick={reset}>
        Reset
      </button>
    </div>
  );
};

export default EmiCalculator;
