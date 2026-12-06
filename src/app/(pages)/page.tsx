import Link from "next/link";
import { connection } from "next/server";
import { MessagesSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HeroFlowArt } from "@/components/ui/HeroFlowArt";
import { PerchedCat } from "@/components/ui/PerchedCat";
import { formatDate } from "@/features/format";
import { pl } from "@/features/i18n/pl";
import { MatchSearch } from "@/features/match/MatchSearch";
import { TaxonomyBadges } from "@/features/projects/ProjectBadges";
import { listOpenNeeds } from "@/server/needs";

const HOME_NEEDS = 6;

export default async function HomePage() {
  await connection(); // fresh needs on every visit (never prerendered at build time)
  const needs = await listOpenNeeds();

  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 pt-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <div className="space-y-5">
          <Badge variant="accent" className="chip-dot-ok px-3 py-1">
            {pl.brand.slogan}
          </Badge>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
            {pl.home.heroTitle}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {pl.home.heroLead}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg">
              <Link href="/projekty">{pl.home.seekerCta}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/dodaj">{pl.home.authorCta}</Link>
            </Button>
          </div>
        </div>
        <HeroFlowArt />
      </section>

      <MatchSearch />

      <div className="cat-clearance">
        <Card className="glass-featured has-cat">
          <PerchedCat name="glam" />
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <CardTitle className="flex items-center gap-2">
                <MessagesSquare className="h-5 w-5 text-[#93c5fd]" aria-hidden="true" />
                {pl.assistant.homeTitle}
              </CardTitle>
              <CardDescription>{pl.assistant.homeBody}</CardDescription>
            </div>
            <div className="shrink-0">
              <Button asChild size="lg">
                <Link href="/asystent">{pl.assistant.homeCta}</Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <section aria-labelledby="home-needs" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 id="home-needs" className="text-2xl font-semibold tracking-tight text-white">
              {pl.home.needsHeading}
            </h2>
            <p className="max-w-3xl text-muted-foreground">{pl.home.needsLead}</p>
          </div>
          {needs.length > 0 ? (
            <Button asChild variant="outline">
              <Link href="/potrzeby#otwarte-potrzeby">{pl.home.needsAll(needs.length)}</Link>
            </Button>
          ) : null}
        </div>
        {needs.length === 0 ? (
          <p className="glass rounded-2xl p-6 text-muted-foreground">{pl.home.needsEmpty}</p>
        ) : (
          <ul
            className={
              needs.length <= 4
                ? "grid gap-5 md:grid-cols-2"
                : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            }
          >
            {needs.slice(0, HOME_NEEDS).map((need) => (
              <li key={need.id}>
                <Card className="flex h-full flex-col">
                  <CardHeader className="gap-2">
                    <CardTitle className="text-base">{need.title}</CardTitle>
                    <CardDescription className="line-clamp-3">{need.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto space-y-2.5">
                    <TaxonomyBadges subcategories={need.subcategories} audiences={[]} />
                    <p className="text-xs text-muted-foreground">
                      {formatDate(need.createdAt)} · {pl.needs.responses(need.responseCount)}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="cat-clearance">
        <Card className="has-cat">
          <PerchedCat name="daisy" />
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <CardTitle>{pl.home.authorCardTitle}</CardTitle>
              <CardDescription>{pl.home.authorCardDesc}</CardDescription>
            </div>
            <div className="shrink-0">
              <Button asChild variant="secondary" size="lg">
                <Link href="/dodaj">{pl.home.authorCta}</Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
