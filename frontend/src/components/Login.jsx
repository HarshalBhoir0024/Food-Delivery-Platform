import { useState } from "react";

function Login() {

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {

    if (user === "" || pass === "") {

      alert("Fill all fields");

    } else {

      alert("Login Success");

    }

  };

  return (

    <div className="login">

      <h2>Login Page</h2>

      <input
        type="text"
        placeholder="Username"
        value={user}
        onChange={(e) =>
          setUser(e.target.value)
        }
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        value={pass}
        onChange={(e) =>
          setPass(e.target.value)
        }
      />

      <br />

      <button onClick={login}>
        Login
      </button>

    </div>

  );

}

export default Login;