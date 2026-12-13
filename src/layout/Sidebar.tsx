import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
    theme: "dark" | "light";
    onThemeToggle: () => void;
}

export const Sidebar = ({ isCollapsed, onToggle, theme, onThemeToggle }: SidebarProps) => {

    const { t } = useTranslation();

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
                <NavLink 
                className={({ isActive }) =>
                    isActive
                        ? "sidebar__nav-item sidebar__nav-item--active"
                        : "sidebar__nav-item"
                }
                to="/"
                end
                title={t("sidebar.home")}>
                    <span className="sidebar__nav-icon">⌂</span>
                    <span className="sidebar__nav-label">{t("sidebar.home")}</span>
                </NavLink>
            </nav>
            <div className="sidebar__bottom">
                <div className="sidebar__settings">
                    <h3 className="sidebar__settings-title">
                        {t("sidebar.settings")}
                    </h3>
                    <NavLink 
                    className={({ isActive }) =>
                        isActive
                            ? "sidebar__language sidebar__language--active"
                            : "sidebar__language"
                    }
                    to="/settings/language"
                    end
                    title={t("sidebar.language")}
                    >
                        <span className="sidebar__language-icon">文</span>
                        <span className="sidebar__language-label">{t("sidebar.language")}</span>
                    </NavLink>
                <div className="sidebar__theme">
                    <span className="sidebar__theme-label">{isCollapsed ? "" : t("sidebar.theme")}</span>
                    <button
                    type="button"
                    className="sidebar__theme-toggle"
                    onClick={onThemeToggle}
                    >
                        {isCollapsed
                            ? (theme === "dark" ? "☀" : "☾")
                            : (theme === "dark" ? t("sidebar.light") : 	t("sidebar.dark"))
                        }
                    </button>
                </div>
                </div>
            </div>
        </aside>
    )
}