import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { LoaderCircle, LogOut, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Glass, PageHeader } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { fetchProfile, updateProfileName } from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/profile")({
  head: () => seo("Profile", "Your name, email and account details."),
  component: Page,
});

function Page() {
  const { user, signOut } = useAuth();
  const userId = user?.id ?? "";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => fetchProfile(userId),
    enabled: Boolean(userId),
  });

  const [fullName, setFullName] = useState("");

  useEffect(() => {
    if (profile?.full_name) {
      setFullName(profile.full_name);
    } else if (user?.user_metadata?.["full_name"]) {
      setFullName(String(user.user_metadata["full_name"]));
    }
  }, [profile, user]);

  const saveMutation = useMutation({
    mutationFn: () => updateProfileName(userId, fullName),
    onSuccess: () => {
      toast.success("Profile updated");
      void queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Could not update profile");
    },
  });

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    void navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Profile" description="Your name, email and account details." />

      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" />
          Loading profile...
        </div>
      ) : (
        <Glass className="p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!fullName.trim()) {
                toast.error("Name cannot be empty");
                return;
              }
              saveMutation.mutate();
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input
                id="profile-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={saveMutation.isPending}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email</Label>
              <Input id="profile-email" value={profile?.email || user?.email || ""} disabled />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                type="submit"
                disabled={saveMutation.isPending}
                className="bg-gradient-primary shadow-glow"
              >
                {saveMutation.isPending ? (
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                ) : (
                  <Save className="mr-2 size-4" />
                )}
                Save Changes
              </Button>
              <Button type="button" variant="secondary" onClick={() => void handleSignOut()}>
                <LogOut className="mr-2 size-4" />
                Sign out
              </Button>
            </div>
          </form>
        </Glass>
      )}
    </div>
  );
}
