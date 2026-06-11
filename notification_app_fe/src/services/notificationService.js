import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWliaGF2c2hhcm1hMjAwNi5jbmJAbXBnaS5lZHUuaW4iLCJleHAiOjE3ODExNzExODEsImlhdCI6MTc4MTE3MDI4MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImViOWYyODg1LWQ1YjktNGZlZC05ZTQyLTYxN2VjODA5Y2FmOCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwic3ViIjoiM2ZlZGRiN2UtOGNhNi00ZjI1LTllOTktZGVkMWNmNGY0N2UwIn0sImVtYWlsIjoidmFpYmhhdnNoYXJtYTIwMDYuY25iQG1wZ2kuZWR1LmluIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwicm9sbE5vIjoiMjMwMDQ2MDEwMDEzMyIsImFjY2Vzc0NvZGUiOiJCQVZEU2giLCJjbGllbnRJRCI6IjNmZWRkYjdlLThjYTYtNGYyNS05ZTk5LWRlZDFjZjRmNDdlMCIsImNsaWVudFNlY3JldCI6IkpZa3NaVW1nTkFoY3h6bXIifQ.3wfvknWwBVSkfTw1vnAvtMKah4YKRG3_0zvACVKQmJY";

export const getNotifications = async (
  page = 1,
  limit = 10,
  notificationType = ""
) => {
  const response = await axios.get(
    `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=${limit}&notification_type=${notificationType}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  return response.data;
};