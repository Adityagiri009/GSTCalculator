function GstForm({
  amount,
  setAmount,
  gstRate,
  setGstRate,
  mode,
  setMode,
  calculateGST,
  resetFields,
}) {
  return (
    <>
      <div className="inputGroup">
        <label>💰 Amount</label>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="inputGroup">
        <label>📊 Calculation Type</label>

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="exclusive">
            GST Exclusive
          </option>

          <option value="inclusive">
            GST Inclusive
          </option>
        </select>
      </div>

      <div className="inputGroup">
        <label>📈 GST Rate</label>

        <select
          value={gstRate}
          onChange={(e) =>
            setGstRate(Number(e.target.value))
          }
        >
          <option value={3}>3%</option>
          <option value={5}>5%</option>
          <option value={12}>12%</option>
          <option value={18}>18%</option>
          <option value={28}>28%</option>
        </select>
      </div>

      <div className="buttons">
        <button onClick={calculateGST}>
          Calculate
        </button>

        <button
          className="reset"
          onClick={resetFields}
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default GstForm;