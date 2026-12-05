import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { PerchedCat, type CatMascotName } from "@/components/ui/PerchedCat";
import { cn } from "@/components/ui/utils";
import { SignInButtons } from "./SignInButtons";

export function SignInPrompt({
  title,
  lead,
  redirectTo,
  cat,
}: {
  title: string;
  lead: string;
  redirectTo: string;
  cat?: CatMascotName;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl", cat && "pt-24")}>
      <Card className={cn(cat && "has-cat")}>
        {cat ? <PerchedCat name={cat} /> : null}
        <CardHeader>
          <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
          <CardDescription className="text-base">{lead}</CardDescription>
        </CardHeader>
        <CardContent>
          <SignInButtons redirectTo={redirectTo} size="lg" />
        </CardContent>
      </Card>
    </div>
  );
}
