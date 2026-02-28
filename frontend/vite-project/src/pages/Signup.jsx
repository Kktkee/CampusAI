import { useState } from "react";
import api from "../api/axios";

export default function Signup() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const signup = async () => {
    await api.post("/auth/signup", data);
    alert("Signup successful");
    window.location = "/";
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Signup</h1>

      <input
        placeholder="Name"
        className="border p-2 w-full mb-2"
        onChange={e => setData({ ...data, name: e.target.value })}
      />

      <input
        placeholder="Email"
        className="border p-2 w-full mb-2"
        onChange={e => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-2"
        onChange={e => setData({ ...data, password: e.target.value })}
      />

      <select
        className="border p-2 w-full mb-4"
        onChange={e => setData({ ...data, role: e.target.value })}
      >
        <option value="user">Student</option>
        <option value="admin">Admin</option>
      </select>

      <button
        onClick={signup}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Signup
      </button>
    </div>
  );
}