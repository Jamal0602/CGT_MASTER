import { isSupabaseConfigured } from "@cgt/auth-sdk";
import { AdminSignIn } from "./sign-in-form";

export default function AuthPage() {
  return (
    <main className="auth-screen">
      <a className="back-link" href="https://cubiz.space">← cubiz.space</a>
      <div className="auth-shell">
        <aside className="auth-aside" aria-label="CGT identity information">
          <div className="auth-aside-grid" aria-hidden="true" />
          <div className="auth-brand">
            <span className="brand-mark" aria-hidden="true">C</span>
            <span><strong>CUBIZ</strong><small>Groups of Technology</small></span>
          </div>
          <div className="aside-copy">
            <p className="eyebrow"><span className="status-dot" /> Central identity bridge</p>
            <h2>One identity.<br /><span>One connected</span><br />CGT ecosystem.</h2>
            <p>Administrator access to CGT platforms, tools, and operations — secured by a single identity.</p>
          </div>
          <div className="aside-points">
            <span><i aria-hidden="true">01</i> Invite-only access</span>
            <span><i aria-hidden="true">02</i> CGT administrator role</span>
            <span><i aria-hidden="true">03</i> Secure identity verification</span>
          </div>
          <div className="aside-orbit aside-orbit-one" aria-hidden="true" />
          <div className="aside-orbit aside-orbit-two" aria-hidden="true" />
        </aside>
        <section className="auth-card" aria-labelledby="auth-title">
          <div className="auth-mark" aria-hidden="true">C</div>
          <p className="eyebrow">CGT / Identity</p>
          <h1 id="auth-title">Administrator sign in</h1>
          <p className="auth-intro">This area is reserved for authorized CGT administrators. Sign in with an account provisioned by your administrator.</p>
          <AdminSignIn configured={isSupabaseConfigured()} />
          <p className="security-note"><span aria-hidden="true">◈</span> Protected with CGT identity services</p>
        </section>
      </div>
      <p className="auth-footer">CGT IDENTITY SERVICES <span>·</span> ADMINISTRATOR ACCESS ONLY</p>
    </main>
  );
}
