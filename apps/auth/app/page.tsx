import { isSupabaseConfigured } from "@cgt/auth-sdk";
import { Card } from "@cgt/ui";

export default function AuthPage() {
  const configured = isSupabaseConfigured();
  return (
    <main className="page-shell">
      <Card>
        <p className="eyebrow">Centralized identity</p>
        <h1>Sign in to CGT</h1>
        <p>Supabase Auth integration starter. Add sign-in methods and callback routes as the identity flow is defined.</p>
        <p role="status">{configured ? "Supabase public environment is configured." : "Set the Supabase public environment variables to enable authentication."}</p>
        <a href="https://cubiz.space">Back to CGT</a>
      </Card>
    </main>
  );
}
