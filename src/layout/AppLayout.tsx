import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import "./AppLayout.css";

interface AppLayoutProps {
    children: React.ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const [theme, setTheme] = useState<"dark" | "light">("dark");

return (
        <div className={isCollapsed ? "app-layout app-layout--collapsed" : "app-layout"}
        data-theme={theme}>

            <Sidebar
            isCollapsed={isCollapsed}
            onToggle={() => setIsCollapsed(prev => !prev)}
            onThemeToggle={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
            theme={theme}
            />

            <main className="main-content">
                <Header/>

                <div className="page-content">
                    {children}
                </div>
            </main>
        </div>
    );
}

export default AppLayout;