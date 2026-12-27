function ChatMessage({ type, text }) {
    const isUser = type === "user";

    return (
        <div
            className={`chat-message-row ${
                isUser ? "user-message-row" : "ai-message-row"
            }`}
        >
            {!isUser && (
                <div className="ai-avatar">
                    ✦
                </div>
            )}

            <div
                className={
                    isUser
                        ? "user-message"
                        : "ai-message"
                }
            >
                {text}
            </div>

            {isUser && (
                <div className="user-avatar">
                    👤
                </div>
            )}
        </div>
    );
}

export default ChatMessage;
