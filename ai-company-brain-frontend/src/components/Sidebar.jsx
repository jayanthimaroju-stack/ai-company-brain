function Sidebar({
    onNewChat,
    onUpload,
    onHistory,
    onLogout,
    onClose
}) {
    return (
        <aside className="app-sidebar" style={styles.sidebar}>

            {/* Mobile Header */}
            <div className="sidebar-mobile-header">
                <h2>Company Brain</h2>

                <button
                    className="sidebar-close"
                    onClick={onClose}
                    aria-label="Close sidebar"
                >
                    ✕
                </button>
            </div>

            {/* Logo */}
            <div style={styles.logo}>
                <span style={styles.logoIcon}>🧠</span>
                <h2 style={styles.logoText}>Company Brain</h2>
            </div>

            {/* New Chat */}
            <button
                style={styles.newChat}
                onClick={onNewChat}
            >
                + New Chat
            </button>

            {/* Navigation */}
            <div style={styles.menu}>

                <button
                    style={styles.menuItem}
                    onClick={onHistory}
                >
                    💬 Chat History
                </button>

                <button
                    style={styles.menuItem}
                    onClick={onUpload}
                >
                    📁 Documents
                </button>

            </div>

            {/* Bottom Section */}
            <div style={styles.bottom}>

                <div style={styles.user}>
                    <div style={styles.avatar}>J</div>
                    <span>Jayanthi</span>
                </div>

                <button
                    style={styles.logout}
                    onClick={onLogout}
                >
                    ↪ Logout
                </button>

            </div>

        </aside>
    );
}

const styles = {
    sidebar: {
        width: "270px",
        height: "100vh",
        background: "#111827",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "22px 16px",
        flexShrink: 0,
        boxSizing: "border-box"
    },

    logo: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "35px"
    },

    logoIcon: {
        fontSize: "25px"
    },

    logoText: {
        fontSize: "18px",
        margin: 0
    },

    newChat: {
        padding: "13px",
        border: "none",
        borderRadius: "8px",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontSize: "14px",
        marginBottom: "25px"
    },

    menu: {
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    },

    menuItem: {
        padding: "13px",
        textAlign: "left",
        background: "transparent",
        border: "none",
        color: "#d1d5db",
        cursor: "pointer",
        borderRadius: "8px",
        fontSize: "14px"
    },

    bottom: {
        marginTop: "auto"
    },

    user: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px"
    },

    avatar: {
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        background: "#2563eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    logout: {
        width: "100%",
        padding: "12px",
        background: "transparent",
        border: "none",
        color: "#f87171",
        textAlign: "left",
        cursor: "pointer"
    }
};

export default Sidebar;
