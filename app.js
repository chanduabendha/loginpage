function Login() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      setMessage("Login Successful ✅");
    } else {
      setMessage("Invalid Username or Password ❌");
    }
  };

  return (
    <div className="login-box">
      <h2>Login Page</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p>{message}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Login />);