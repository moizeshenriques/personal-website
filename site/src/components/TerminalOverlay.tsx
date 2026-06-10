import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type KeyboardEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

// ── Types ──────────────────────────────────────────────────────────────────

type LineKind = "input" | "ok" | "err" | "block";

type Line = {
  kind: LineKind;
  text: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
};

// ── Static content ─────────────────────────────────────────────────────────

const HELP_TEXT = `available commands:
  help / ?         this list
  ls               list pages and files
  cd <page>        go to: home, about, projects
  whoami           bio
  cat <file>       read: now, skills, awards, resume.pdf
  projects         list projects
  open <target>    open: github, linkedin, email
  tree             site tree
  fortune          random thought
  date             current time
  clear            clear screen   (or ctrl+l)
  exit             close terminal  (or esc)`;

const TREE = `~
├── home/
│   ├── hero
│   ├── now/
│   └── selected-work
├── about/
│   ├── education
│   ├── experience/
│   ├── skills
│   └── awards
├── projects/
│   ├── 01-filecopy
│   ├── 02-rpc-framework
│   ├── 03-universal-machine
│   └── 04-ppmdiff
└── resume.pdf`;

const FORTUNES = [
  "the best interface is the one you don't notice — until you do.",
  "every distributed system is a garden you can't water all of at once.",
  "read the assembly. it will tell you the truth.",
  "sustainability and software both reward people who plant for the long term.",
  "interdisciplinary is just another word for refusing to stop being curious.",
  "the kernel doesn't care about your feelings. that's part of its charm.",
];

function makeWelcome(location: string): Line {
  return {
    kind: "block",
    text: `┌─────────────────────────────────────────────────────────────┐
│  moizes.almeida — portfolio terminal                        │
│  v1.0.0 · ${location.padEnd(38)}│
└─────────────────────────────────────────────────────────────┘
type 'help' for commands, or 'cd projects' to jump straight in.
press 'esc' or '~' to close.`,
  };
}

// ── Line renderer ──────────────────────────────────────────────────────────

function OutputLine({ line }: { line: Line }) {
  const base: React.CSSProperties = { whiteSpace: "pre-wrap", margin: "2px 0" };

  if (line.kind === "input") {
    return (
      <div style={{ margin: "6px 0" }}>
        <span style={{ color: "var(--electric)" }}>moizes@portfolio:~$</span>{" "}
        <span>{line.text}</span>
      </div>
    );
  }
  if (line.kind === "err") {
    return <div style={{ ...base, color: "#ffb3a8" }}>{line.text}</div>;
  }
  if (line.kind === "ok") {
    return <div style={{ ...base, color: "var(--electric)" }}>{line.text}</div>;
  }
  // block
  return <div style={{ ...base, color: "#d4f5c8" }}>{line.text}</div>;
}

// ── Main component ─────────────────────────────────────────────────────────

export default function TerminalOverlay({ open, onClose }: Props) {
  const navigate = useNavigate();
  const { data } = useLang();
  const [history, setHistory] = useState<Line[]>(() => [makeWelcome(data.location)]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Lock / unlock body scroll and focus input
  useEffect(() => {
    if (open) {
      document.body.classList.add("terminal-on");
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.classList.remove("terminal-on");
    }
    return () => document.body.classList.remove("terminal-on");
  }, [open]);

  // Auto-scroll to bottom on new output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const append = useCallback((lines: Line | Line[]) => {
    setHistory((h) => [...h, ...(Array.isArray(lines) ? lines : [lines])]);
  }, []);

  const runCmd = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      append({ kind: "input", text: cmd });
      if (cmd) setCmdHistory((c) => [...c, cmd]);
      setHistIdx(-1);

      const [base, ...args] = cmd.split(/\s+/);

      switch (base) {
        case "":
          break;

        case "help":
        case "?":
          append({ kind: "block", text: HELP_TEXT });
          break;

        case "ls":
          append({
            kind: "block",
            text: "home  about  projects  resume.pdf  now  awards  skills",
          });
          break;

        case "cd": {
          const target = args[0];
          if (!target) {
            append({ kind: "err", text: "cd: missing operand" });
            break;
          }
          const clean = target.replace(/^\/+|\/+$/g, "");
          const pages: Record<string, string> = {
            home: "/",
            about: "/about",
            projects: "/projects",
          };
          if (clean === "..") {
            append({ kind: "ok", text: "→ /" });
            setTimeout(() => { navigate("/"); onClose(); }, 350);
          } else if (pages[clean]) {
            append({ kind: "ok", text: `→ navigating to /${clean}` });
            setTimeout(() => { navigate(pages[clean]); onClose(); }, 350);
          } else {
            append({ kind: "err", text: `cd: no such page: ${target}` });
          }
          break;
        }

        case "whoami":
          append({
            kind: "block",
            text: `${data.fullName}\n${data.tagline}\n\n${data.location} · ${data.email}`,
          });
          break;

        case "cat": {
          const target = args[0];
          if (target === "now" || target === "now.txt") {
            append({
              kind: "block",
              text: data.now.map((n) => `[${n.kind}] ${n.text}`).join("\n"),
            });
          } else if (target === "skills" || target === "skills.txt") {
            append({
              kind: "block",
              text: Object.entries(data.skills)
                .map(([k, v]) => `${k}:\n  ${v.join(", ")}`)
                .join("\n\n"),
            });
          } else if (target === "awards" || target === "awards.txt") {
            append({
              kind: "block",
              text: data.awards
                .map((a) => `* ${a.title} (${a.year})\n  ${a.body}`)
                .join("\n\n"),
            });
          } else if (target === "resume.pdf") {
            append({ kind: "ok", text: "→ opening résumé download" });
            setTimeout(() => {
              window.open("/assets/Resume - Moizes Almeida.pdf", "_blank");
            }, 200);
          } else if (!target) {
            append({ kind: "err", text: "cat: missing file" });
          } else {
            append({ kind: "err", text: `cat: ${target}: no such file` });
          }
          break;
        }

        case "projects":
          append({
            kind: "block",
            text: data.projects
              .map((p) => `${p.n}  ${p.title.padEnd(20)} ${p.kicker}`)
              .join("\n"),
          });
          break;

        case "echo":
          append({ kind: "block", text: args.join(" ") });
          break;

        case "date":
          append({ kind: "block", text: new Date().toString() });
          break;

        case "clear":
          setHistory([]);
          break;

        case "sudo":
          append({
            kind: "err",
            text: "moizes is not in the sudoers file. this incident will be reported. 🌱",
          });
          break;

        case "exit":
        case "quit":
        case "q":
          append({ kind: "ok", text: "bye 👋" });
          setTimeout(onClose, 250);
          break;

        case "open": {
          const target = args[0];
          if (target === "github") {
            window.open(`https://github.com/${data.github}`, "_blank");
            append({ kind: "ok", text: "→ github" });
          } else if (target === "linkedin") {
            window.open(`https://linkedin.com/in/${data.linkedin}`, "_blank");
            append({ kind: "ok", text: "→ linkedin" });
          } else if (target === "email" || target === "mail") {
            window.location.href = `mailto:${data.email}`;
            append({ kind: "ok", text: `→ mailto:${data.email}` });
          } else {
            append({ kind: "err", text: `open: unknown target: ${target}` });
          }
          break;
        }

        case "fortune": {
          const f = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
          append({ kind: "block", text: f });
          break;
        }

        case "tree":
          append({ kind: "block", text: TREE });
          break;

        default:
          append({
            kind: "err",
            text: `${base}: command not found · try 'help'`,
          });
      }
    },
    [append, navigate, onClose]
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCmd(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const ni =
        histIdx === -1 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(ni);
      setInput(cmdHistory[ni]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === -1) return;
      const ni = histIdx + 1;
      if (ni >= cmdHistory.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(ni);
        setInput(cmdHistory[ni]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className="term-overlay on"
      role="dialog"
      aria-modal="true"
      aria-label="Terminal overlay"
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 12,
          borderBottom: "1px solid rgba(200,255,184,0.2)",
          marginBottom: 14,
          fontSize: 12,
        }}
      >
        <span style={{ color: "var(--electric)" }} aria-hidden="true">
          moizes@portfolio:~$
        </span>
        <span style={{ color: "rgba(200,255,184,0.6)" }}>
          terminal ·{" "}
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "inherit",
              font: "inherit",
              cursor: "pointer",
              textDecoration: "underline",
              padding: 0,
            }}
          >
            esc to close
          </button>
        </span>
      </div>

      {/* Output history — aria-live so screen readers announce new output */}
      <div
        ref={scrollRef}
        className="scroll-hide"
        aria-live="polite"
        aria-label="Terminal output"
        style={{
          flex: 1,
          overflowY: "auto",
          fontSize: 14,
          lineHeight: 1.55,
          paddingRight: 8,
        }}
      >
        {history.map((line, i) => (
          <OutputLine key={i} line={line} />
        ))}
      </div>

      {/* Input row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          paddingTop: 12,
          borderTop: "1px solid rgba(200,255,184,0.2)",
          marginTop: 8,
          fontSize: 14,
        }}
      >
        <label
          htmlFor="term-input"
          style={{ color: "var(--electric)" }}
          aria-hidden="true"
        >
          moizes@portfolio:~$
        </label>
        <input
          id="term-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="term-input mono"
          aria-label="Terminal command input"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#c8ffb8",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 14,
          }}
        />
        <span className="blink" style={{ color: "var(--electric)" }} aria-hidden="true">
          ▊
        </span>
      </div>
    </div>
  );
}
