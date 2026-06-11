import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWliaGF2c2hhcm1hMjAwNi5jbmJAbXBnaS5lZHUuaW4iLCJleHAiOjE3ODExNjk0MjksImlhdCI6MTc4MTE2ODUyOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjkzNzExNThjLWMzYzEtNGNlMy1iZDQ2LWU5OWU3NjJiODIwOSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwic3ViIjoiM2ZlZGRiN2UtOGNhNi00ZjI1LTllOTktZGVkMWNmNGY0N2UwIn0sImVtYWlsIjoidmFpYmhhdnNoYXJtYTIwMDYuY25iQG1wZ2kuZWR1LmluIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwicm9sbE5vIjoiMjMwMDQ2MDEwMDEzMyIsImFjY2Vzc0NvZGUiOiJCQVZEU2giLCJjbGllbnRJRCI6IjNmZWRkYjdlLThjYTYtNGYyNS05ZTk5LWRlZDFjZjRmNDdlMCIsImNsaWVudFNlY3JldCI6IkpZa3NaVW1nTkFoY3h6bXIifQ.Cskyr-9y8tZGosYg4cETn4qv_D3fLvdQt8nb4peY_kE";

export const getNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {

  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      },

      params: {
        page,
        limit,
        notification_type: type
      }
    }
  );

  return response.data;
};