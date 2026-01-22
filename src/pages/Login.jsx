import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔐 TEMP ROLE LOGIC (for demo)
    const role =
      email === "admin@gmail.com" ? "admin" : "user";

    // Save auth info
    localStorage.setItem(
      "auth",
      JSON.stringify({
        token: "logged-in",
        role,
        email,
      })
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-lg w-[360px]">
        <h2 className="text-white text-2xl font-semibold mb-6 text-center">
          Admin Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 rounded bg-slate-700 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 rounded bg-slate-700 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg transition"
          >
            Login
          </button>
        </form>

        {/* DEMO CREDENTIALS */}
        <div className="mt-4 text-xs text-slate-400 text-center">
          <p>Admin: <span className="text-white">admin@gmail.com</span></p>
          <p>User: any other email</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
