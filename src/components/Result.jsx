function Result({
  baseAmount,
  gstAmount,
  totalAmount,
}) {
  const gst = Number(gstAmount);

  const cgst = (gst / 2).toFixed(2);
  const sgst = (gst / 2).toFixed(2);

  const copyResult = () => {
    navigator.clipboard.writeText(`
Base Amount : ₹${baseAmount}
CGST : ₹${cgst}
SGST : ₹${sgst}
Total GST : ₹${gstAmount}
Total Amount : ₹${totalAmount}
`);

    alert("Result Copied Successfully");
  };

  return (
    <div className="result">

      <h3>
        Base Amount
        <span>₹{baseAmount}</span>
      </h3>

      <h3>
        CGST
        <span>₹{cgst}</span>
      </h3>

      <h3>
        SGST
        <span>₹{sgst}</span>
      </h3>

      <h3>
        Total GST
        <span>₹{gstAmount}</span>
      </h3>

      <h2>
        Total Amount
        <span>₹{totalAmount}</span>
      </h2>

      <button
        className="copy"
        onClick={copyResult}
      >
        📋 Copy Result
      </button>

    </div>
  );
}

export default Result;