"use client";

import * as React from "react";
import { Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pl } from "@/features/i18n/pl";

const FONT_SIZE_KEY = "shelflife:font-size";
const PREFS_EVENT = "shelflife:a11y-change";

function subscribePrefs(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(PREFS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(PREFS_EVENT, onChange);
  };
}

function readPref(key: string, expectedValue: string): boolean {
  try {
    return window.localStorage.getItem(key) === expectedValue;
  } catch {
    return false;
  }
}

function writePref(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage access restrictions
  }
  window.dispatchEvent(new Event(PREFS_EVENT));
}

export function AccessibilityControls() {
  const largeFont = React.useSyncExternalStore(
    subscribePrefs,
    () => readPref(FONT_SIZE_KEY, "large"),
    () => false,
  );

  React.useEffect(() => {
    delete document.documentElement.dataset.contrast;
    document.documentElement.dataset.fontSize = largeFont ? "large" : "normal";
  }, [largeFont]);

  return (
    <div role="group" aria-label={pl.a11y.toolbarLabel} className="flex items-center gap-2">
      <Button
        type="button"
        variant={largeFont ? "default" : "outline"}
        size="sm"
        aria-pressed={largeFont}
        onClick={() => writePref(FONT_SIZE_KEY, largeFont ? "normal" : "large")}
      >
        <Type className="h-4 w-4" aria-hidden="true" />
        <span>{pl.a11y.largeFont}</span>
      </Button>
    </div>
  );
}
