import { useState } from "react";
import "./App.css";

const API_URL = "https://ptl4hh0jxj.execute-api.us-east-2.amazonaws.com/default/msqlweb-api";
const API_KEY = "8vm7a7Ayb45tEE5zBLR0n7yvcb3D78a61dFGi4OE";

function App() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("SELECT VERSION()");

  const runQuery = async () => {
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      // Separar múltiples queries por ";" y limpiar vacíos
      const queries = query
        .split(";")
        .map((q) => q.trim())
        .filter((q) => q.length > 0);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "x-api-key": API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ queries }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Logo superior institucional */}
      <div className="top-brand">
        <img src="/itss_logo.png" alt="ITSS Logo" className="itss-logo" />
      </div>

      <header className="app-header">
        {/* Logo AWS Amplify */}
        <div className="brand-logo" title="AWS Amplify">
          <svg
            width="64"
            height="48"
            viewBox="0 0 80 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.5 48L32.8 21.5L39.2 32.6L30.3 48H17.5ZM36.2 15.6L42.5 4.7L67.5 48H54.8L36.2 15.6ZM10 48L29.4 14.4L33.1 20.8L17.4 48H10Z"
              fill="#FF9900"
            />
          </svg>
          <span className="amplify-text">AWS Amplify</span>
        </div>

        <h1>MySQL Query Runner</h1>

        {/* Logo MySQL */}
        <div className="brand-logo" title="MySQL Database">
          <svg
            width="92"
            height="56"
            viewBox="0 0 120 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M84 28C82 19 74 11 63 9C59 8 56 9 54 11C51 9 47 8 43 9C46 11 48 13 49 16C45 20 43 25 44 31C46 28 49 26 53 26C56 26 59 28 61 31C63 25 68 21 75 21C78 21 81 23 84 28Z"
              stroke="#00758F"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="60"
              y="56"
              textAnchor="middle"
              fontFamily="Segoe UI, Arial, sans-serif"
              fontWeight="800"
              fontSize="24"
              letterSpacing="-0.5"
            >
              <tspan fill="#00758F">My</tspan>
              <tspan fill="#F29111">SQL</tspan>
            </text>
          </svg>
        </div>
      </header>

      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        rows={4}
        placeholder="Enter SQL query... Use ; to separate multiple queries"
      />
      <button onClick={runQuery} disabled={loading}>
        {loading ? "Running..." : "Run Query"}
      </button>

      {error && (
        <div className="result error">
          <pre>Error: {error}</pre>
        </div>
      )}

      {results.map((result, index) => (
        <div key={index} className="result success">
          <p className="query-label">
            Query {index + 1}: <code>{result.query}</code>
          </p>
          <p>
            {result.count} row{result.count !== 1 ? "s" : ""} returned
          </p>
          <table>
            <thead>
              <tr>
                {result.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default App;