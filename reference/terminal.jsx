// Terminal mode — toggleable CLI overlay
const { useState: useStateT, useEffect: useEffectT, useRef: useRefT } = React;

function TerminalOverlay({ open, onClose, onNav }) {
  const D = window.DATA;
  const [history, setHistory] = useStateT(() => initialHistory(D));
  const [input, setInput] = useStateT("");
  const [cmdHistory, setCmdHistory] = useStateT([]);
  const [histIdx, setHistIdx] = useStateT(-1);
  const inputRef = useRefT(null);
  const scrollRef = useRefT(null);

  useEffectT(() => {
    if (open) {
      document.body.classList.add("terminal-on");
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.classList.remove("terminal-on");
    }
    return () => document.body.classList.remove("terminal-on");
  }, [open]);

  useEffectT(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const append = (lines) => {
    setHistory((h) => [...h, ...(Array.isArray(lines) ? lines : [lines])]);
  };

  const runCmd = (raw) => {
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
        append({ kind: "block", text: "home  about  projects  resume.pdf  now  awards  skills" });
        break;
      case "cd": {
        const target = args[0];
        if (!target) { append({ kind: "err", text: "cd: missing operand" }); break; }
        const clean = target.replace(/^\/+|\/+$/g, "");
        if (["home", "about", "projects"].includes(clean)) {
          append({ kind: "ok", text: `→ navigating to /${clean}` });
          setTimeout(() => { onNav(clean); onClose(); }, 350);
        } else if (clean === "..") {
          append({ kind: "ok", text: "→ /" });
          setTimeout(() => { onNav("home"); onClose(); }, 350);
        } else {
          append({ kind: "err", text: `cd: no such page: ${target}` });
        }
        break;
      }
      case "whoami":
        append({ kind: "block", text: `${D.fullName}\n${D.tagline}\n\n${D.location} · ${D.email}` });
        break;
      case "cat": {
        const t = args[0];
        if (t === "now" || t === "now.txt") {
          append({ kind: "block", text: D.now.map((n) => `[${n.kind}] ${n.text}`).join("\n") });
        } else if (t === "skills" || t === "skills.txt") {
          append({ kind: "block", text: Object.entries(D.skills).map(([k, v]) => `${k}:\n  ${v.join(", ")}`).join("\n\n") });
        } else if (t === "awards" || t === "awards.txt") {
          append({ kind: "block", text: D.awards.map((a) => `* ${a.title} (${a.year})\n  ${a.body}`).join("\n\n") });
        } else if (t === "resume.pdf") {
          append({ kind: "ok", text: "→ opening résumé download" });
          setTimeout(() => { window.open("Resume - Moizes Almeida.pdf", "_blank"); }, 200);
        } else if (!t) {
          append({ kind: "err", text: "cat: missing file" });
        } else {
          append({ kind: "err", text: `cat: ${t}: no such file` });
        }
        break;
      }
      case "projects":
        append({ kind: "block", text: D.projects.map((p) => `${p.n}  ${p.title.padEnd(20)} ${p.kicker}`).join("\n") });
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
        append({ kind: "err", text: "moizes is not in the sudoers file. this incident will be reported. 🌱" });
        break;
      case "exit":
      case "quit":
      case "q":
        append({ kind: "ok", text: "bye 👋" });
        setTimeout(onClose, 250);
        break;
      case "open": {
        const t = args[0];
        if (t === "github") { window.open("https://github.com/" + D.github, "_blank"); append({ kind: "ok", text: "→ github" }); }
        else if (t === "linkedin") { window.open("https://linkedin.com/in/" + D.linkedin, "_blank"); append({ kind: "ok", text: "→ linkedin" }); }
        else if (t === "email" || t === "mail") { window.location.href = "mailto:" + D.email; append({ kind: "ok", text: "→ mailto:" + D.email }); }
        else append({ kind: "err", text: `open: unknown target: ${t}` });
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
        append({ kind: "err", text: `${base}: command not found · try 'help'` });
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter") {
      runCmd(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const ni = histIdx === -1 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(ni);
      setInput(cmdHistory[ni]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === -1) return;
      const ni = histIdx + 1;
      if (ni >= cmdHistory.length) { setHistIdx(-1); setInput(""); }
      else { setHistIdx(ni); setInput(cmdHistory[ni]); }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div className={"term-overlay term-scan" + (open ? " on" : "")}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: "1px solid rgba(200,255,184,0.2)", marginBottom: 14, fontSize: 12 }}>
        <span style={{ color: "var(--electric)" }}>moizes@portfolio:~$</span>
        <span style={{ color: "rgba(200,255,184,0.6)" }}>
          terminal · <span style={{ cursor: "pointer", textDecoration: "underline" }} onClick={onClose}>esc to close</span>
        </span>
      </div>

      <div ref={scrollRef} className="scroll-hide" style={{ flex: 1, overflowY: "auto", fontSize: 14, lineHeight: 1.55, paddingRight: 8 }}>
        {history.map((line, i) => (
          <Line key={i} line={line} />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 12, borderTop: "1px solid rgba(200,255,184,0.2)", marginTop: 8, fontSize: 14 }}>
        <span style={{ color: "var(--electric)" }}>moizes@portfolio:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          className="term-input mono"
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
        <span className="blink" style={{ color: "var(--electric)" }}>▊</span>
      </div>
    </div>
  );
}

function Line({ line }) {
  if (line.kind === "input") {
    return (
      <div style={{ margin: "6px 0" }}>
        <span style={{ color: "var(--electric)" }}>moizes@portfolio:~$</span>{" "}
        <span>{line.text}</span>
      </div>
    );
  }
  if (line.kind === "err") {
    return <div style={{ color: "#ffb3a8", whiteSpace: "pre-wrap", margin: "2px 0" }}>{line.text}</div>;
  }
  if (line.kind === "ok") {
    return <div style={{ color: "var(--electric)", whiteSpace: "pre-wrap", margin: "2px 0" }}>{line.text}</div>;
  }
  return <div style={{ whiteSpace: "pre-wrap", margin: "2px 0", color: "#d4f5c8" }}>{line.text}</div>;
}

const HELP_TEXT = `available commands:
  help / ?         this list
  ls               list pages and files
  cd <page>        go to: home, about, projects, contact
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
│   ├── bio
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

function initialHistory(D) {
  return [
    { kind: "block", text:
`┌─────────────────────────────────────────────────────────────┐
│  moizes.almeida — portfolio terminal                        │
│  v1.0.0 · ${D.location}                                   │
└─────────────────────────────────────────────────────────────┘
type 'help' for commands, or 'cd projects' to jump straight in.
press 'esc' or '~' to close.`
    },
  ];
}

window.TerminalOverlay = TerminalOverlay;
