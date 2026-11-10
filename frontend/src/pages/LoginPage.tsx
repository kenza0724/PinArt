import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

function LoginPage() {
  const { error, login, loggingIn } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await login({
        username,
        password,
      });

      navigate("/");
    } catch {
      // AuthContext provides the error message.
    }
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-6 rounded-xl border bg-card p-6 shadow-sm"
      >
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Log in to continue to PinArt.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" disabled={loggingIn} className="w-full">
          {loggingIn ? "Logging in..." : "Login"}
        </Button>
      </form>
    </main>
  );
}

export default LoginPage;
