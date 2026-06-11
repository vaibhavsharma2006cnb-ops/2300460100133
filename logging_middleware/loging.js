const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWliaGF2c2hhcm1hMjAwNi5jbmJAbXBnaS5lZHUuaW4iLCJleHAiOjE3ODExNjU5MTAsImlhdCI6MTc4MTE2NTAxMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjViYjcwMTY1LTllNjEtNGI4Zi1hM2M3LTU3NjQ2ZDExYWYzMCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwic3ViIjoiM2ZlZGRiN2UtOGNhNi00ZjI1LTllOTktZGVkMWNmNGY0N2UwIn0sImVtYWlsIjoidmFpYmhhdnNoYXJtYTIwMDYuY25iQG1wZ2kuZWR1LmluIiwibmFtZSI6InZhaWJoYXYgc2hhcm1hIiwicm9sbE5vIjoiMjMwMDQ2MDEwMDEzMyIsImFjY2Vzc0NvZGUiOiJCQVZEU2giLCJjbGllbnRJRCI6IjNmZWRkYjdlLThjYTYtNGYyNS05ZTk5LWRlZDFjZjRmNDdlMCIsImNsaWVudFNlY3JldCI6IkpZa3NaVW1nTkFoY3h6bXIifQ.vSQEHenOKUS9m-xyErzQtXfyRxDES7KWE5t1p_pYc_s";
async function Log(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

module.exports = Log;