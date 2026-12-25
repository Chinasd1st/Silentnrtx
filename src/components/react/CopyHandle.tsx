import { useEffect, useRef, useState } from "react";
import { MdCheck, MdContentCopy } from "react-icons/md";

interface Props {
  value: string;
  label: string;
  /** "{value}" is replaced with the copied text. */
  copiedText: string;
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

/* Inline confirmation: the button flips to a tick for a moment, while a
   visually hidden live region announces the copied value to screen readers.
   No visual toast — per UX guidance, a small copy action is confirmed in place. */
const HOLD_MS = 1600;

export default function CopyHandle({ value, label, copiedText }: Props) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await writeClipboard(value);
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), HOLD_MS);
  };

  return (
    <>
      <button type="button" className="icon-btn state" onClick={copy} aria-label={label} title={label}>
        {done ? (
          <MdCheck className="copy-tick" aria-hidden="true" size={22} />
        ) : (
          <MdContentCopy aria-hidden="true" size={20} />
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {done ? copiedText.replace("{value}", value) : ""}
      </span>
    </>
  );
}
