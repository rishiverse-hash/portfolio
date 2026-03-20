"use client";

import { FloatingDock, DockItem } from "@/components/ui/floating-dock";
import {
    Home,
    User,
    FolderKanban,
    Cpu,
    Mail,
} from "lucide-react";

const navItems: DockItem[] = [
    {
        title: "Home",
        icon: <Home className="h-full w-full" />,
        href: "#home",
        onClick: () => scrollTo("home"),
    },
    {
        title: "About",
        icon: <User className="h-full w-full" />,
        href: "#about",
        onClick: () => scrollTo("about"),
    },
    {
        title: "Projects",
        icon: <FolderKanban className="h-full w-full" />,
        href: "#projects",
        onClick: () => scrollTo("projects"),
    },
    {
        title: "Skills",
        icon: <Cpu className="h-full w-full" />,
        href: "#skills",
        onClick: () => scrollTo("skills"),
    },
    {
        title: "Contact",
        icon: <Mail className="h-full w-full" />,
        href: "#contact",
        onClick: () => scrollTo("contact"),
    },
];

function scrollTo(id: string) {
    const mainContent = document.getElementById("main-portfolio-content");
    const el = mainContent ? mainContent.querySelector(`#${id}`) : document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }
}

export default function NavigationDock() {
    return <FloatingDock items={navItems} />;
}
