"use client";

import { profileData } from "@/data/profile";
import { jumpTo } from "@/lib/jump";

/** Quick navigation, opened with Ctrl+K or Cmd+K. */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  const commands = [
    ...profileData.navLinks.map((link) => ({
      label: `Go to ${link.label}`,
      action: () => void jumpTo(link.href.slice(1)),
    })),
    { label: "Open resume", action: () => void window.open(profileData.resumeUrl, "_blank") },
  ];

  return (
    <div className="palette" data-lenis-prevent onClick={onClose}>
      <div role="dialog" aria-label="Quick navigation" onClick={(e) => e.stopPropagation()}>
        {commands.map((command, i) => (
          <button
            key={command.label}
            autoFocus={i === 0}
            onClick={() => {
              onClose();
              command.action();
            }}
          >
            {command.label}
          </button>
        ))}
      </div>
    </div>
  );
}
