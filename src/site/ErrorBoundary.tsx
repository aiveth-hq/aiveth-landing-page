import { Component, type ErrorInfo, type ReactNode } from "react";
import { ThemeStyle } from "@/theme/ThemeProvider";
import { CONTACT_EMAIL } from "@/lib/links";
import { siteCss, t } from "./theme";

/** When a page breaks while it draws, the visitor gets a plain page with a way on — never a
 *  blank screen (React's error boundary). It draws nothing of the site's own pieces, so the piece
 *  that broke can't break this too. A new address starts afresh (`resetKey`). */
export default class ErrorBoundary extends Component<{ resetKey: string; children: ReactNode }, { broken: boolean }> {
  state = { broken: false };

  static getDerivedStateFromError(): { broken: boolean } {
    return { broken: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("page_broke", error, info.componentStack);
  }

  componentDidUpdate(before: { resetKey: string }): void {
    if (this.state.broken && before.resetKey !== this.props.resetKey) this.setState({ broken: false });
  }

  render(): ReactNode {
    if (!this.state.broken) return this.props.children;
    const pill = { display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, fontWeight: 500 } as const;
    return (
      <div className="av" style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: t.bg, color: t.text, fontFamily: "Inter, system-ui, sans-serif", padding: 24 }}>
        <ThemeStyle css={siteCss} />
        <main role="alert" style={{ maxWidth: 520, textAlign: "center" }}>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: "-0.03em" }}>Something went wrong on this page</h1>
          <p style={{ margin: "14px 0 28px", color: t.text2 }}>
            Reloading usually fixes it. If it keeps happening, write to <a href={`mailto:${CONTACT_EMAIL}`} style={{ textDecoration: "underline" }}>{CONTACT_EMAIL}</a>.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={() => window.location.reload()} style={{ ...pill, border: "none", background: t.btnBg, color: t.btnText }}>Reload the page</button>
            <a href="/" style={{ ...pill, border: `1px solid ${t.border}` }}>Back to the home page</a>
          </div>
        </main>
      </div>
    );
  }
}
