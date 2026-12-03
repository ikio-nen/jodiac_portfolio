import { useEffect, useState } from "react";
import { STUDIO } from "../data/site";

/**
 * Global toast + mailto helper:
 * Clicking any `mailto:` link copies the studio email to the clipboard and
 * shows a brief confirmation pill so users without a desktop mail client
 * still get immediate, working feedback.
 */
export default function EmailToast() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="mailto:"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const email = anchor.getAttribute("href")?.replace(/^mailto:/i, "").split("?")[0] || STUDIO.email;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }

      setToast(`Copied ${email} to clipboard ✦`);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setToast(null), 3200);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}
