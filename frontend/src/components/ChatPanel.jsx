import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setInteractionData } from "../store/interactionSlice";

function ChatPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const dispatch = useDispatch();

  const handleSend = async () => {
    if (!message.trim()) return;

    // Add user message to chat
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: message,
      },
    ]);

    try {
    const response = await axios.post("http://127.0.0.1:8000/chat", {
  message,
});

console.log(response);
console.log(response.data);


let data = {};

if (response.data.status === "success" && response.data.data) {
  try {
    data = JSON.parse(response.data.data);
    dispatch(setInteractionData(data));
  } catch (error) {
    console.error("JSON Parse Error:", error);
    console.log("Raw Response:", response.data.data);
  }
} else {
  console.log("Backend Error:", response.data.message);
}
      // Detect edit requests
      const isEdit =
        message.toLowerCase().includes("actually") ||
        message.toLowerCase().includes("update") ||
        message.toLowerCase().includes("change") ||
        message.toLowerCase().includes("edit");

      // Add assistant message
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: isEdit
            ? "Interaction updated successfully."
            : "Interaction logged successfully.",
        },
      ]);

      console.log("Dispatched to Redux");
      setMessage("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <span>🤖</span>
        <h2 className="text-xl font-semibold text-gray-800">AI Assistant</h2>
      </div>
      <p className="text-sm text-gray-500 mb-4">Log interaction via chat</p>

      {/* Chat Messages */}
      <div className="flex-1 border border-gray-200 rounded-2xl p-4 bg-gray-50 overflow-y-auto space-y-3">
        {messages.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-700 max-w-[85%]">
            Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-xl max-w-[85%] text-sm ${
              msg.role === "user"
                ? "bg-blue-100 ml-auto text-right"
                : "bg-white border border-gray-200 mr-auto text-gray-800"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="mt-4">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="3"
          placeholder="Describe interaction..."
          className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleSend}
          className="mt-3 w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-medium hover:bg-blue-700 transition"
        >
          Log
        </button>
      </div>
    </div>
  );
}

export default ChatPanel;