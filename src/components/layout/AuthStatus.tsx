import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignInButtons } from "@/features/auth/SignInButtons";
import { authorDisplayName } from "@/features/projects/AuthorChip";
import { pl } from "@/features/i18n/pl";
import { signOut } from "@/server/auth";
import { getCurrentAuthor } from "@/server/session";

export async function AuthStatus() {
  const author = await getCurrentAuthor();

  if (!author) {
    return <SignInButtons redirectTo="/skrzynka" size="sm" />;
  }

  const displayName = authorDisplayName(author);

  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span
        className="max-w-[9.5rem] truncate text-muted-foreground"
        title={pl.auth.signedInAs(displayName)}
      >
        {displayName}
      </span>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <Button type="submit" size="sm" variant="ghost" className="px-2.5">
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          {pl.auth.signOut}
        </Button>
      </form>
    </div>
  );
}
