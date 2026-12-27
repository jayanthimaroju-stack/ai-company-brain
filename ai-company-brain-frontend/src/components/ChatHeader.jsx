function ChatHeader({ onMenuClick }) {
    return (
        <header className="chat-header" style={styles.header}>

            <div className="header-left">

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                >
                    ☰
                </button>

                <div>
                    <h2 style={styles.title}>AI Company Brain</h2>

                    <div style={styles.status}>
                        <span style={styles.statusDot}></span>
                        AI Assistant
                    </div>
                </div>

            </div>

            <div className="header-right" style={styles.right}>
                <span style={styles.badge}>
                    ✨ RAG Enabled
                </span>

                <button
                    className="header-more"
                    style={styles.more}
                    aria-label="More options"
                >
                    ⋮
                </button>
            </div>

        </header>
    );
}

const styles = {
    header: {
        height: "68px",
        minHeight: "68px",
        padding: "0 28px",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #e5e7eb",
        boxSizing: "border-box"
    },

    title: {
        fontSize: "18px",
        fontWeight: "600",
        margin: 0,
        color: "#111827"
    },

    status: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "12px",
        color: "#6b7280",
        marginTop: "4px"
    },

    statusDot: {
        width: "7px",
        height: "7px",
        borderRadius: "50%",
        background: "#22c55e"
    },

    right: {
        display: "flex",
        alignItems: "center",
        gap: "16px"
    },

    badge: {
        background: "#eff6ff",
        color: "#2563eb",
        padding: "7px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "500"
    },

    more: {
        border: "none",
        background: "transparent",
        fontSize: "22px",
        cursor: "pointer",
        color: "#6b7280"
    }
};

export default ChatHeader;
