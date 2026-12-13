import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Routes, Route } from "react-router-dom";
import ApplicationsPage from "../pages/ApplicationsPage";
import LanguagePage from "../pages/LanguagePage";

import "./AppLayout.css";

function AppLayout() {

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
                    <Routes>
                        <Route path="/" element={<ApplicationsPage />}/>
                        <Route path="/settings/language" element={<LanguagePage />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}

export default AppLayout;