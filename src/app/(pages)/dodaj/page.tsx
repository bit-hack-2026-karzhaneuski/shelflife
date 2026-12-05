import { pl } from "@/features/i18n/pl";
import { auth, signIn } from "@/server/auth";
import { RepositoryPicker } from "./repository-picker";

export default async function AddProjectPage() {
  const session = await auth();

  async function signInWithGitHub() {
    "use server";
    await signIn("github", { redirectTo: "/dodaj" });
  }

  return (
    <>
      <h1>{pl.nav.addProject}</h1>
      <RepositoryPicker signedIn={Boolean(session?.user)} signInAction={signInWithGitHub} />
    </>
  );
}
