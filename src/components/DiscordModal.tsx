"use client";

interface DiscordModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  [key: string]: any;
}

export default function DiscordModal(_props?: DiscordModalProps) {
  // Pop-up-ul Discord este dezactivat complet și nu va mai apărea deloc pe ecran.
  return null;
}