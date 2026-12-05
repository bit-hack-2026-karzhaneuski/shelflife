import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pl } from "@/features/i18n/pl";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <Badge variant="accent">{pl.brand.slogan}</Badge>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {pl.home.heroTitle}
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">{pl.home.heroLead}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild size="lg">
            <Link href="/projekty">{pl.home.seekerCta}</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/dodaj">{pl.home.authorCta}</Link>
          </Button>
        </div>
      </section>

      <section aria-label={pl.brand.tagline} className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{pl.home.seekerCardTitle}</CardTitle>
            <CardDescription>{pl.home.seekerCardDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge>{pl.modes.USE}</Badge>
              <Badge>{pl.modes.CO_DEVELOP}</Badge>
              <Badge>{pl.modes.TAKE_OVER}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{pl.home.authorCardTitle}</CardTitle>
            <CardDescription>{pl.home.authorCardDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="secondary" size="sm">
              <Link href="/dodaj">{pl.home.authorCta}</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{pl.home.needsCardTitle}</CardTitle>
            <CardDescription>{pl.home.needsCardDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="secondary" size="sm">
              <Link href="/potrzeby">{pl.home.needsCta}</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
