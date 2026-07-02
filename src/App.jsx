import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import GstForm from "./components/GstForm";
import Result from "./components/Result";
import History from "./components/History";
import ContactForm from "./components/Contect";
import Footer from "./components/Footer";

function App() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [mode, setMode] = useState("exclusive");

  const [baseAmount, setBaseAmount] = useState(0);
  const [gstAmount, setGstAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] =
    useState("calculator");

  useEffect(() => {
    const savedHistory =
      JSON.parse(
        localStorage.getItem("gstHistory")
      ) || [];

    setHistory(savedHistory);
  }, []);

  const calculateGST = () => {
    const value = Number(amount);

    if (!value || value <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    let gst;
    let base;
    let total;

    if (mode === "exclusive") {
      gst = (value * gstRate) / 100;
      total = value + gst;
      base = value;
    } else {
      base = value / (1 + gstRate / 100);
      gst = value - base;
      total = value;
    }

    setBaseAmount(base.toFixed(2));
    setGstAmount(gst.toFixed(2));
    setTotalAmount(total.toFixed(2));

    const newEntry = {
      amount: value,
      gstRate,
      gstAmount: gst.toFixed(2),
      totalAmount: total.toFixed(2),
      mode,
      date: new Date().toLocaleString(),
    };

    const updatedHistory = [
      newEntry,
      ...history,
    ];

    setHistory(updatedHistory);

    localStorage.setItem(
      "gstHistory",
      JSON.stringify(updatedHistory)
    );
  };

  const resetFields = () => {
    setAmount("");
    setBaseAmount(0);
    setGstAmount(0);
    setTotalAmount(0);
  };

  const clearHistory = () => {
    localStorage.removeItem("gstHistory");
    setHistory([]);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="tabs">
          <button
            className={
              activeTab === "calculator"
                ? "activeTab"
                : ""
            }
            onClick={() =>
              setActiveTab("calculator")
            }
          >
            🧮 Calculator
          </button>

          <button
            className={
              activeTab === "history"
                ? "activeTab"
                : ""
            }
            onClick={() =>
              setActiveTab("history")
            }
          >
            📜 History
          </button>

          <button
            className={
              activeTab === "contact"
                ? "activeTab"
                : ""
            }
            onClick={() =>
              setActiveTab("contact")
            }
          >
            📧 Contact
          </button>
        </div>

        {activeTab === "calculator" && (
          <>
            <GstForm
              amount={amount}
              setAmount={setAmount}
              gstRate={gstRate}
              setGstRate={setGstRate}
              mode={mode}
              setMode={setMode}
              calculateGST={calculateGST}
              resetFields={resetFields}
            />

            <Result
              baseAmount={baseAmount}
              gstAmount={gstAmount}
              totalAmount={totalAmount}
            />
          </>
        )}

        {activeTab === "history" && (
          <History
            history={history}
            clearHistory={clearHistory}
          />
        )}

        {activeTab === "contact" && (
          <ContactForm />
        )}

        <Footer />

      </div>
    </div>
  );
}

export default App;