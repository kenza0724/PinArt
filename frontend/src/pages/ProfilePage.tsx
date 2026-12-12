import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link, Navigate } from "react-router";

function ProfilePage(){
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p role="status">Loading profile...</p>
            </main>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace/>
    }

    return (
        <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">
                    Your account
                </p>

                <h1 className="mt-2 text-3xl font-bold tracking-tight">
                    Profile
                </h1>

                <dl className="mt-8 grid gap-6">
                    <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                            Username
                        </dt>
                        <dd className="mt-1 text-lg">
                            {user.username}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                            Email
                        </dt>
                        <dd className="mt-1 text-lg">
                            {user.email}
                        </dd>
                    </div>
                </dl>

                <Button asChild variant="outline" className="mt-8">
                    <Link to="/">Back to home</Link>
                </Button>
            </div>
        </main>
    )
}

export default ProfilePage;