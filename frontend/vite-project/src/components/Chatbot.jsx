import { useState } from "react";
import api from "../../../api/axios";

export default function Chatbot() {
  const [msg, setMsg] = useState("");
  const [reply, setReply] = useState(null);

  const send = async () => {
    const res = await api.post("/chat", { message: msg });
    setReply(res.data);
  };

  return (
    <div className="p-4 border">
      <input onChange={e => setMsg(e.target.value)} />
      <button onClick={send}>Ask</button>

      {reply && (
        <div>
          <p>{reply.suggestion}</p>
          <p>{reply.reason}</p>
        </div>
      )}
    </div>
  );
}