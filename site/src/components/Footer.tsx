import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { ui } = useLang();
  // Split "press ~ for terminal" / "pressione ~ para o terminal" on the tilde
  const [before, after] = ui.footer.termHint.split("~");

  return (
    <footer>
      <div className="fline">
        <span>© {new Date().getFullYear()} moizes almeida</span>
        <span>
          {before}
          <kbd
            style={{
              padding: "1px 5px",
              border: "1px solid var(--hairline)",
              borderRadius: 3,
              fontFamily: "inherit",
            }}
          >
            ~
          </kbd>
          {after}
        </span>
      </div>
    </footer>
  );
}
