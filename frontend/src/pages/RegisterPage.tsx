import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

function RegisterPage() {
  const { error, register, registering } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [email, setEmail] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password != confirmPassword) {
      setPasswordError("Passwords dont match.");
      return;
    }
    setPasswordError("");
    try {
      await register({
        username,
        email,
        password,
      });

      navigate("/login");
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
          <h1 className="text-2xl font-semibold">Create your account</h1>
          <p className="text-sm text-muted-foreground">
            Register to continue to PinArt.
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
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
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
              autoComplete="new-password"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm password</Label>

            <Input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
          </div>
        </div>

        {passwordError || error && (
          <p className="text-sm text-destructive" role="alert">
            {passwordError || error}
          </p>
        )}
        <Button type="submit" disabled={registering} className="w-full">
          {registering ? "Registering..." : "Register"}
        </Button>
      </form>
    </main>
  );
}

export default RegisterPage;
