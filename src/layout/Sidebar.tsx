import "./Sidebar.css";

interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
    theme: "dark" | "light";
    onThemeToggle: () => void;
}

export const Sidebar = ({ isCollapsed, onToggle, theme, onThemeToggle }: SidebarProps) => {
    return (
        <aside className={isCollapsed ? "sidebar sidebar--collapsed" : "sidebar"}>
            <div className="sidebar__brand">
                <span className="sidebar__logo">JT</span>
                <button
                type="button"
                className="sidebar__toggle"
                onClick={onToggle}
                >{isCollapsed ? "→" : "←"}</button>
            </div>

            <nav className="sidebar__nav">
                <button 
                className="sidebar__nav-item sidebar__nav-item--active"
                type="button"
                title="Главная">
                    <span className="sidebar__nav-icon">⌂</span>
                    <span className="sidebar__nav-label">Главная</span>
                </button>
            </nav>
            <div className="sidebar__bottom">
                <div className="sidebar__settings">
                    <h3 className="sidebar__settings-title">
                        Настройки
                    </h3>
                    <button 
                    className="sidebar__language"
                    type="button"
                    title="Язык"
                    >
                        <span className="sidebar__language-icon">文</span>
                        <span className="sidebar__language-label">Язык</span>
                    </button>
                <div className="sidebar__theme">
                    <span className="sidebar__theme-label">{isCollapsed ? "" : "Тема"}</span>
                    <button
                    type="button"
                    className="sidebar__theme-toggle"
                    onClick={onThemeToggle}
                    >
                        {isCollapsed
                            ? (theme === "dark" ? "☀" : "☾")
                            : (theme === "dark" ? "Светлая" : "Тёмная")
                        }
                    </button>
                </div>
                </div>
            </div>
        </aside>
    )
}