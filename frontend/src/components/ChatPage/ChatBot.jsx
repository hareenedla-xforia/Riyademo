import { useEffect, useState, useRef } from "react";
import { Box, TextField, IconButton, Typography, Paper } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { text: "Hi! how may I answer your questions?", user: false },
  ]);
  const [input, setInput] = useState("");
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const hasRun = useRef(false);

   useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const playAudio = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/audio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "Hi! how may I answer your questions?" }),
        });
        const data = await response.json();

        const binary = atob(data.response.audio);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

        const audioBlob = new Blob([bytes], { type: "audio/mpeg" });
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play();

        return () => URL.revokeObjectURL(audioUrl);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    // playAudio();
  }, []);


  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages([...messages, { text: userMessage, user: true }]);
    setInput("");

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      console.log("Response data:", data);
      setMessages((prev) => [
        ...prev,
        { text: data.response.text, user: false },
      ]);

      // Play audio from backend
      // const binary = atob(data.response.audio);
      // const bytes = new Uint8Array(binary.length);
      // for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      // const audioBlob = new Blob([bytes], { type: "audio/mpeg" });
      // const audioUrl = URL.createObjectURL(audioBlob);
      // const audio = new Audio(audioUrl);
      // audio.play();
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Sorry, something went wrong.", user: false },
      ]);
    }
  };

  const toggleRecording = async () => {
    if (recording) {
      // Stop recording
      mediaRecorderRef.current.stop();
      setRecording(false);
    } else {
      // Start recording
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Your browser does not support audio recording.");
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) audioChunksRef.current.push(event.data);
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
          const formData = new FormData();
          formData.append("audio", audioBlob, "voice-message.webm");

          try {
            const response = await fetch("http://127.0.0.1:8000/voice", {
              method: "POST",
              body: formData,
            });
            const data = await response.json();
            setMessages((prev) => [
              ...prev,
              { text: data.response.text, user: false },
            ]);
          } catch (error) {
            console.error("Error sending voice:", error);
          }
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start();
        setRecording(true);
      } catch (error) {
        console.error("Error accessing microphone:", error);
      }
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
      <Box sx={{ p: 2, backgroundColor: "#000", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6">Sales Chatbot</Typography>
        <IconButton onClick={onClose} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, p: 2, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1 }}>
        {messages.map((msg, index) => (
          <Paper
            key={index}
            sx={{
              p: 1,
              alignSelf: msg.user ? "flex-end" : "flex-start",
              backgroundColor: msg.user ? "#222" : "#e0e0e0",
              color: msg.user ? "#fff" : "#000",
              borderRadius: 3,
              maxWidth: "70%",
            }}
          >
            {msg.text}
          </Paper>
        ))}
      </Box>

      <Box sx={{ p: 2, display: "flex", gap: 1, backgroundColor: "#fff", borderTop: "1px solid #e0e0e0" }}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "20px",
              "& fieldset": { borderColor: "#000" },
              "&:hover fieldset": { borderColor: "#555" },
              "&.Mui-focused fieldset": { borderColor: "#000" },
            },
          }}
        />

        <IconButton
          color="primary"
          onClick={toggleRecording}
          sx={{
            backgroundColor: recording ? "#f44336" : "#000",
            color: "#fff",
            "&:hover": { backgroundColor: recording ? "#d32f2f" : "#111" },
          }}
        >
          {recording ? <MicOffIcon /> : <MicIcon />}
        </IconButton>

        <IconButton
          color="primary"
          onClick={handleSend}
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            "&:hover": { backgroundColor: "#111" },
          }}
        >
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Chatbot;