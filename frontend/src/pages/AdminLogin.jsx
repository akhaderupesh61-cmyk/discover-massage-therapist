import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Eye, EyeOff } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const response = await fetch(
      "https://discover-massage-backend.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          username: username,
          password: password,
        }),
      },
    );

    if (!response.ok) {
      alert("Invalid username or password");
      return;
    }

    const token = await response.text();

    localStorage.setItem("token", token);
    navigate("/admin");

    console.log("Login Successful");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F0E8] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-[#4A3428] mb-8">
          Admin Login
        </h1>

        <form className="flex flex-col gap-5" onSubmit={handleLogin}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="border p-3 rounded-lg outline-none focus:border-[#A67C52]"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border p-3 pr-12 rounded-lg outline-none focus:border-[#A67C52]"
            />

            {password.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A87935]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            )}
          </div>

          <button
            type="submit"
            className="bg-[#4A3428] text-white p-3 rounded-lg hover:bg-[#6B4B3E]"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
