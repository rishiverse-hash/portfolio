"use client";

import React from "react";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ProjectsSection from "@/components/sections/projects";
import SkillsSection from "@/components/sections/skills";
import ContactSection from "@/components/sections/contact";
import NavigationDock from "@/components/navigation/dock";

export default function PortfolioLayout() {
    return (
        <div className="relative bg-[#6B6060]">
            <NavigationDock />
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
        </div>
    );
}
