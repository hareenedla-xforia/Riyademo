import React, { useState } from 'react';
import NavBar from '../components/NavBar/Navbar';
import { StyledFab } from './HomeStyled';
import Chatbot from '../components/ChatPage/ChatBot';

export default function Home() {
  const [showChatbot, setShowChatbot] = useState(false);

  const toggleChatbot = () => {
    setShowChatbot((prev) => !prev);
  };

  return (
    <>
      <NavBar pageType={"home"} />
      {showChatbot && (
        <div
          style={{
            position: "fixed",
            bottom:"20px",
            right: "20px",
            width: "450px",
            height: "700px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: "8px",
            backgroundColor: "#fff",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          <Chatbot onClose={toggleChatbot}/>
        </div>
      )}

      {!showChatbot && (
        <StyledFab
          aria-label="chatbot"
          onClick={toggleChatbot}
          style={{
            position: "fixed",
            bottom: "40px",
            right: "30px",
            zIndex: 1000,
          }}
        >
          Bot
        </StyledFab>
      )}
    </>
  );
}
