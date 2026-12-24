"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import SimulatorSection from "@/components/SimulatorSection";
import ChannelsSection from "@/components/ChannelsSection";
import IndustriesSection from "@/components/IndustriesSection";
import RoiCalculator from "@/components/RoiCalculator";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import SiteFooter from "@/components/SiteFooter";
import AdminModal from "@/components/AdminModal";
import { DEFAULT_MODEL_CONFIG, type ModelConfig } from "@/lib/models";
import { DEFAULT_SCENARIO_ID } from "@/lib/scenarios";

export default function CavabdehApp() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [scenarioId, setScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [config, setConfig] = useState<ModelConfig>(DEFAULT_MODEL_CONFIG);

  const openAdmin = () => setAdminOpen(true);
  const updateConfig = (patch: Partial<ModelConfig>) =>
    setConfig((previous) => ({ ...previous, ...patch }));

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans">
      <TopBar config={config} onOpenAdmin={openAdmin} />
      <SiteHeader onOpenAdmin={openAdmin} />
      <Hero />
      <SimulatorSection
        activeId={scenarioId}
        onSelect={setScenarioId}
        model={config.model}
        onOpenAdmin={openAdmin}
      />
      <ChannelsSection />
      <IndustriesSection />
      <RoiCalculator />
      <PricingSection />
      <FaqSection />
      <SiteFooter onOpenAdmin={openAdmin} />
      {adminOpen && (
        <AdminModal
          config={config}
          onChange={updateConfig}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}
