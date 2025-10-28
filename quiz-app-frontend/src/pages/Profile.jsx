import React, { useEffect, useState } from "react";
import { getHistory } from "../services/api";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [history, setHistory] = useState([]);
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await getHistory(token);
        setHistory(data);
      } catch (err) {
        alert("Failed to fetch history");
      }
    };

    if (token) fetchHistory();
  }, [token]);

  return (
    <div>
      <div className="page-container">
        <h1>{user?.name}'s Profile</h1>
        {console.log(user)}
        <h2>Quiz History</h2>
        {console.log("History",history)}
        {history.length === 0 ? (
          <p>No history found. Attempt some quizzes!</p>
        ) : (
          <div>
            {history.map((h, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: "10px",
                  padding: "15px",
                  margin: "10px 0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  width: "350px"
                }}
              >
                <p><strong>Section:</strong> {h.section}</p>
                <p><strong>Score:</strong> {h.score}</p>
                <p>
                  <strong>Attempted At:</strong>{" "}
                  {new Date(h.attemptedAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
