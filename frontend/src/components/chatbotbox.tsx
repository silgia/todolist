export default function Chatbotbox(props: { chatId: string }) {
    return (
        <div className="flex-1 shrink-0 overflow-auto p-3 bg-white">
            <p>chatbox: {props.chatId}</p>
        </div>
    );
}