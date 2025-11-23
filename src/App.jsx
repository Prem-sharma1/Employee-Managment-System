import Login from "./components/Auth/Login";

import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// import { useEffect } from "react";
// import { setLocalStorage } from "./utils/localStorage";
// import { getLocalStorage } from "./utils/localStorage";
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "./context/AuthProvider";
function App() {
  // useEffect(() => {
  //   getLocalStorage();
  // }, []);
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData, setUserData] = useContext(AuthContext);
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data);
    }
  }, []);
  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (userData) {
      const employee = userData.find(
        (e) => email == e.email && e.password == password
      );

      if (employee) {
        setUser("employees");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employees", data: employee })
        );
      }
    } else {
      alert("invalid user");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashboard changeUser={setUser} handleLogin={handleLogin} />
      ) : (
        ""
      )}
      {user == "employees" ? (
        <EmployeeDashboard
          handleLogin={handleLogin}
          changeUser={setUser}
          data={loggedInUserData}
        />
      ) : (
        ""
      )}
    </>
  );
}

export default App;
