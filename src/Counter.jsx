import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const MIN = 0;
  const MAX = 100;

  const getColor = () => {
  if (count === 0) return "#9ca3af";   
  if (count > 0) return "#22c55e";     
  return "#ef4444";                    
};

  const handleInput = () => {
    let value = Number(inputValue);

    if (value < MIN) value = MIN;
    if (value > MAX) value = MAX;

    setCount(value);
    setInputValue("");
  };
   
  
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={{ ...styles.count, color: getColor() }}>{count}</h1>

        <div style={styles.inputRow}>
          <input
            type="number"
            placeholder="Enter number..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={styles.input}
          />
          <button style={styles.setButton} onClick={handleInput}>
            Set
          </button>
        </div>

        <div style={styles.row}>
          <button
            style={styles.button}
            disabled={count >= MAX}
            onClick={() => setCount(count + 1)}
          >
            +1
          </button>

          <button
            style={styles.button}
            disabled={count >= MAX}
            onClick={() => setCount(count + 5)}
          >
            +5
          </button>

          <button
            style={styles.button}
            disabled={count >= MAX}
            onClick={() => setCount(count + 10)}
          >
            +10
          </button>
        </div>

        <div style={styles.row}>
          <button
            style={styles.button}
            disabled={count <= MIN}
            onClick={() => setCount(count - 1)}
          >
            -1
          </button>

          <button
            style={styles.button}
            disabled={count <= MIN}
            onClick={() => setCount(count - 5)}
          >
            -5
          </button>

          <button
            style={styles.button}
            disabled={count <= MIN}
            onClick={() => setCount(count - 10)}
          >
            -10
          </button>
        </div>

        <button style={styles.reset} onClick={() => setCount(0)}>
          Reset
        </button>

      </div>
    </div>
  );
}

const styles = {

  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6,#ec4899)",
    fontFamily: "Poppins, sans-serif"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    width: "320px"
  },

  count: {
    fontSize: "60px",
    marginBottom: "20px",
    fontWeight: "bold"
  },

  row: {
    margin: "10px 0"
  },

  button: {
    margin: "6px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    color: "white",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    boxShadow: "0 6px 12px rgba(0,0,0,0.2)"
  },

  reset: {
    marginTop: "15px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    color: "white",
    background: "linear-gradient(135deg,#f43f5e,#ec4899)",
    boxShadow: "0 6px 12px rgba(0,0,0,0.2)"
  },

  inputRow: {
    marginBottom: "15px"
  },

  input: {
    padding: "8px",
    width: "120px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    marginRight: "8px"
  },

  setButton: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#22c55e",
    color: "white",
    cursor: "pointer"
  }

};

export default Counter;