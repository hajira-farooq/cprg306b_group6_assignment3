/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Reusable modal dialog wrapper for the IMR movies portal. The
 * input is its children, whatever content should appear inside the dialog.
 * It draws a dimmed full-screen backdrop and centres a white box on top of it,
 * setting an explicit text colour so the content stays readable in any theme.
 * The output is the children displayed in a styled overlay. Opening and closing
 * is controlled by the parent component.
 */

import { ReactNode } from "react";

export default function Modal({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-lg bg-white p-6 text-slate-900 shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}