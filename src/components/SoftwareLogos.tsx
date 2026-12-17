import React from "react";

interface SoftwareLogoProps {
  name: string;
  className?: string;
}

// Map software names to clean 2-3 letter professional initials
const getInitials = (name: string): string => {
  switch (name) {
    case "Blender": return "BL";
    case "Cinema 4D": return "C4D";
    case "ZBrush": return "ZB";
    case "Houdini": return "HD";
    case "Unreal Engine 5": return "UE5";
    case "Twinmotion": return "TM";
    case "Foundry Nuke": return "NK";
    case "Adobe After Effects": return "AE";
    case "DaVinci Resolve & Fusion": return "DVR";
    case "Redshift": return "RS";
    case "Arnold": return "AR";
    case "Octane Render": return "OC";
    case "V-Ray": return "VR";
    case "Karma XPU": return "KX";
    case "3DEqualizer": return "3DE";
    case "Boujou": return "BJ";
    case "ComfyUI": return "CF";
    case "Quixel Mixer": return "QM";
    case "iClone 8": return "IC";
    case "Character Creator 4": return "CC";
    default:
      return name
        .split(" ")
        .map(w => w[0])
        .join("")
        .substring(0, 3)
        .toUpperCase();
  }
};

export function SoftwareLogo({ name, className = "w-7 h-7" }: SoftwareLogoProps) {
  const initials = getInitials(name);

  return (
    <div 
      className={`${className} rounded-md bg-[#161616] border border-white/10 flex items-center justify-center shrink-0 shadow-inner group-hover/tool:border-vfx-gold/50 transition-colors duration-300`}
    >
      <span className="font-mono text-[10px] font-bold tracking-wider text-white/90">
        {initials}
      </span>
    </div>
  );
}
