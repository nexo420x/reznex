"use client";

import { useState } from "react";
import { Toggle } from "@/components/ui/liquid-toggle";
import { useTranslations } from "@/context/LocaleContext";

function ToggleWithState({ variant }: { variant: "default" | "success" | "warning" | "danger" }) {
  const [checked, setChecked] = useState(false);
  const t = useTranslations();
  return <Toggle variant={variant} checked={checked} onCheckedChange={setChecked}
    aria-label={t("account.public", "Cont Public (Vizibil comunității)")} />;
}

export function DefaultToggleDemo() { return <ToggleWithState variant="default" />; }
export function SuccessToggleDemo() { return <ToggleWithState variant="success" />; }
export function WarningToggleDemo() { return <ToggleWithState variant="warning" />; }
export function DangerToggleDemo() { return <ToggleWithState variant="danger" />; }
