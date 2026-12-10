"use client";

import {
  Activity,
  BarChart3,
  FileText,
  MessageCircle,
  Sparkles,
  Upload,
} from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const ICONS = {
  upload: Upload,
  chart: BarChart3,
  sparkles: Sparkles,
  file: FileText,
  activity: Activity,
  message: MessageCircle,
};

function FeatureIcon({ name }) {
  const Icon = ICONS[name] || Sparkles;
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand transition-all duration-300 group-hover:border-brand/60 group-hover:shadow-[0_0_20px_rgba(57,255,20,0.25)]">
      <Icon size={20} aria-hidden />
    </span>
  );
}

/**
 * layout="grid"  -> 2-column feature cards (flagship)
 * layout="list"  -> compact stacked rows (secondary feature)
 */
export default function ProjectFeatures({ features, layout = "grid" }) {
  if (layout === "list") {
    return (
      <Stagger as="ul" className="flex flex-col gap-3" stagger={0.1}>
        {features.map((f) => (
          <StaggerItem
            as="li"
            key={f.title}
            className="group flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-brand/40"
          >
            <FeatureIcon name={f.icon} />
            <div>
              <h4 className="text-[15px] font-semibold text-white">{f.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.summary}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    );
  }

  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2" stagger={0.08}>
      {features.map((f) => (
        <StaggerItem
          as="li"
          key={f.title}
          className="group flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand/[0.03]"
        >
          <FeatureIcon name={f.icon} />
          <div>
            <h4 className="text-base font-semibold text-white">{f.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.summary}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
