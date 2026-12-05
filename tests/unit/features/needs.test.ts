import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import NeedsPage from "@/app/(pages)/potrzeby/page";
import { pl } from "@/features/i18n/pl";
import { emptyDraft, listNeeds, publishNeed } from "@/features/needs/needs";
import type { operations } from "@/types/api";

type List = operations["listNeeds"]["responses"][200]["content"]["application/json"];
type Payload = operations["createNeed"]["requestBody"]["content"]["application/json"];
type Created = operations["createNeed"]["responses"][201]["content"]["application/json"];

const payload = {
  title: "Grafik sal",
  description: "Prosty grafik rezerwacji sal.",
  tags: ["sale", "NGO"],
  website: "",
} satisfies Payload;
const created = {
  id: "need-1",
  title: payload.title,
  description: payload.description,
  tags: payload.tags,
  status: "OPEN",
  responseCount: 0,
  responses: [],
  createdAt: "2026-12-05T12:00:00Z",
} satisfies Created;

afterEach(() => vi.unstubAllGlobals());

it("loads an empty board and returns only open needs, newest first", async () => {
  const older = { ...created, id: "need-2", createdAt: "2026-12-04T12:00:00Z" };
  const fixture = { items: [older, { ...created, status: "CLOSED" }, created] } satisfies List;
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ items: [] } satisfies List))
    .mockResolvedValueOnce(Response.json(fixture));
  vi.stubGlobal("fetch", fetch);
  const signal = new AbortController().signal;
  await expect(listNeeds(signal)).resolves.toEqual([]);
  await expect(listNeeds(signal)).resolves.toEqual([created, older]);
  expect(fetch).toHaveBeenCalledWith("/api/needs", { signal, cache: "no-store" });
});

it("prefills only the draft fields and makes no publication request on entry", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const searchParams = Promise.resolve({
    ...payload,
    tags: payload.tags,
    contactEmail: "prywatny@example.com",
    website: "bot",
  });
  const markup = renderToStaticMarkup(await NeedsPage({ searchParams }));
  expect(markup).toContain('value="Grafik sal"');
  expect(markup).toContain("Prosty grafik rezerwacji sal.");
  expect(markup).toContain('value="sale, NGO"');
  expect(markup).not.toContain("prywatny@example.com");
  expect(markup).not.toContain('value="bot"');
  expect(fetch).not.toHaveBeenCalled();
});

it("validates empty drafts and lets the same draft be retried after a failed POST", async () => {
  const draft = { ...payload, title: " Grafik sal ", tags: "sale, , NGO" };
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 429 }))
    .mockResolvedValueOnce(Response.json(created, { status: 201 }));
  vi.stubGlobal("fetch", fetch);
  await expect(publishNeed(emptyDraft, "")).resolves.toEqual({
    feedback: pl.needs.validation.title,
  });
  expect(fetch).not.toHaveBeenCalled();
  await expect(publishNeed(draft, "")).resolves.toEqual({ feedback: pl.needs.publishError });
  await expect(publishNeed(draft, "")).resolves.toEqual({
    feedback: pl.needs.published,
    need: created,
  });
  expect(fetch.mock.calls).toEqual(
    Array(2).fill([
      "/api/needs",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    ]),
  );
});
