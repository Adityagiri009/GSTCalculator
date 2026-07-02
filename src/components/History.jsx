function History({ history, clearHistory }) {
  return (
    <div className="history">

      <div className="historyHeader">
        <h2>📜 Calculation History</h2>

        {history.length > 0 && (
          <button
            className="clearBtn"
            onClick={clearHistory}
          >
            🗑️ Clear
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="emptyHistory">
          No calculations yet.
        </p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            className="historyCard"
          >
            <p>
              💰 Amount: ₹{item.amount}
            </p>

            <p>
              📈 GST Rate: {item.gstRate}%
            </p>

            <p>
              ⚙️ Mode: {item.mode}
            </p>

            <p>
              🧾 GST: ₹{item.gstAmount}
            </p>

            <p>
              ✅ Total: ₹{item.totalAmount}
            </p>

            <small>
              🕒 {item.date}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default History;