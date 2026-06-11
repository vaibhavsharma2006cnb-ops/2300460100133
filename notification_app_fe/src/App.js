import { useEffect, useState } from "react";
import { getNotifications } from "./services/notificationService";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    loadNotifications();
  }, [page, filter]);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications(page, 10, filter);
      setNotifications(data.notifications || []);
    } catch (error) {
      console.error(error);
    }
  };

  const priorityNotifications = notifications.slice(0, 3);

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "auto" }}>
      <h1>Notifications</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>Filter: </label>

        <select
          value={filter}
          onChange={(e) => {
            setPage(1);
            setFilter(e.target.value);
          }}
        >
          <option value="">All</option>
          <option value="Event">Event</option>
          <option value="Result">Result</option>
          <option value="Placement">Placement</option>
        </select>
      </div>

      <h2>Priority Notifications</h2>

      {priorityNotifications.map((item) => (
        <div
          key={`priority-${item.ID}`}
          style={{
            border: "2px solid #444",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            background: "#f8f8f8",
          }}
        >
          <strong>🔥 {item.Message}</strong>
        </div>
      ))}

      <hr />

      <h2>All Notifications</h2>

      {notifications.map((item, index) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid gray",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px",
          }}
        >
          {index < 3 && (
            <span
              style={{
                background: "green",
                color: "white",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              NEW
            </span>
          )}

          <h3>{item.Type}</h3>

          <p>{item.Message}</p>

          <small>{item.Timestamp}</small>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;