import { useEffect, useState } from "react";
import { getNotifications } from "./services/notificationService";

function App() {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();

      console.log("API Response:", data);

      setNotifications(data.notifications || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>

      {notifications.map((item) => ( 
        <div
          key={item.ID}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;