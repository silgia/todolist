import {useState} from "react";
import { Link, useParams, useNavigate} from "react-router-dom";
import Navbar from "../components/Navbar";
import ChatbotBox from "../components/chatbotbox";

export default function ChatbotPage() {
  const [chats,setChat] = useState([
    {
      id: '1',
      title: 'chat 1',
    },
    {
      id: '2',
      title: 'chat 2',
    }
  ]);

  const params = useParams();
  const navigate = useNavigate();

  const chatId = params.chatId;

  console.log("chat id:", chatId);

  const handleNewChat = () => {
    const id = Math.random()*10;
    setChat((prev) => {
      return [
      ...prev,
      {id: id.toString(),
        title: 'Chat' + id}]});
    navigate('/app/chatbot/' + id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-teal-300 to-yellow-200">
      <Navbar />

      <div className="w-full-min-h-screen flex">
        <div className="w-[25vw] shrink-0 p-4">
          <button onClick={handleNewChat} className="px-4 py-2 border-teal-400 border-2 hover:cursor-points bg-white">
            + New Chat
          </button>

          <div className="h-[80vh] mt-3"></div>
          {chats.map((chat) => {
            return (
              <Link
              key={chat.id}
              to={`/app/chatbot/${chat.id}`}
              className="bg-white-block mb-2 p-3">
                {chat.title}
              </Link>
            );
          })}
        </div>
      {chatId ? (
        <ChatbotBox chatId={chatId} />
      ) : (
        <p className="p-3">choose or start a new chat</p>
      )}
      </div>
    </div>
  );
}