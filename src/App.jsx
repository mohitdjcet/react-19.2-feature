// import { Activity, useEffect,useState } from "react";

// function App(){
//   const [showChat, setShowChat] = useState(false);
//   return(
//     <div>
//       <button onClick={() => setShowChat(!showChat)}>
//         {showChat ? 'Hide Chat' : 'Show Chat'}
//       </button>
//       {/* Old Way
//       {showChat && <ChatRoom />} */}
//       {/* New Way */}
//       <Activity mode={ showChat ? 'visible' : 'hidden' }>
//         <ChatRoom />
//       </Activity>
//     </div>
//   )
// }

// export default App;

// function ChatRoom() {
//   useEffect(() => {
//     console.log("ChatRoom mounted");
//     return () => {
//       console.log("ChatRoom unmounted");
//     };
//   }, []);
//   return <div>Welcome to the Chat Room!</div>;
// }


import { useEffect, useState, useEffectEvent } from "react";

function NotificationExample({theme}){

  const showMessage = useEffectEvent(() => {
    console.log("Notification via Theme inside useEffectEvent:", theme);
  });
  useEffect(() => {
    console.log("Rerendering Notification UseEffect with theme");
    const id = setInterval(() => {
      showMessage(); // Calls the latest version of showMessage
  }, 2000);
    return () => clearInterval(id);
  }, []);// Empty dependency array 
  return <h1>Theme :{theme}</h1>
}

console.log("Rerendering Notification Component with theme One");
export default function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change Theme
      </button>
      <NotificationExample theme={theme} />
    </div>
  )
}
  