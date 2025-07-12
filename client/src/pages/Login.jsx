import { useState } from "react";
import InputField from "../components/InputField";
import { login } from "../utils/api";
import { useNavigate } from "react-router-dom"; // 👈 add this at the top

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
// Inside your component
const navigate = useNavigate(); // 👈 add this line before handleSubmit

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const result = await login(form);
    localStorage.setItem("token", result.token); // Save the token
    alert("Login successful!");
    navigate("/booking"); // 👈 redirect to booking page
  } catch (err) {
    alert("Login failed: " + err.message);
  }
};


  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>
      <form onSubmit={handleSubmit}>
        <InputField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
