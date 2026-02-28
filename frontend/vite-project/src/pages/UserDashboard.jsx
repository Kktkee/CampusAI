import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    api.get("/foods/recommend", {
      headers: { Authorization: "Bearer " + localStorage.token }
    }).then(res => setFoods(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Food Recommendations</h1>

      {foods.map(f => (
        <div key={f.id} className="border p-3 m-2">
          <h2>{f.name} — ₹{f.price}</h2>
          <p>{f.reason}</p>
        </div>
      ))}
    </div>
  );
}