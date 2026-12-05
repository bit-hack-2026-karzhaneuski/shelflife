export const pl = {
  brand: {
    name: "ShelfLife",
    slogan: "Nie marnuj — podaj dalej",
    tagline: "Porzucone projekty z GitHuba znajdują nowych użytkowników",
    description:
      "Opisz swoją potrzebę zwykłym językiem po polsku. Sztuczna inteligencja dopasuje gotowe, darmowe projekty z cmentarzyska repozytoriów i pokaże, co już działa, a czego jeszcze brakuje.",
  },
  nav: {
    ariaLabel: "Nawigacja główna",
    home: "Start",
    catalogue: "Katalog projektów",
    needs: "Tablica potrzeb",
    addProject: "Dodaj projekt z GitHuba",
    inbox: "Skrzynka zapytań",
    signInGithub: "Zaloguj się przez GitHub",
    signOut: "Wyloguj",
  },
  a11y: {
    skipToContent: "Przejdź do treści",
    toolbarLabel: "Ustawienia dostępności",
    highContrast: "Wysoki kontrast",
    largeFont: "Większa czcionka",
    enabled: "Włączono",
    disabled: "Wyłączono",
  },
  modes: {
    USE: "Weź i używaj",
    CO_DEVELOP: "Szukam współautora",
    TAKE_OVER: "Oddam w opiekę",
  },
  requestActions: {
    USE: "Użyj",
    CO_DEVELOP: "Rozwijaj wspólnie",
    TAKE_OVER: "Przejmij opiekę",
  },
  readiness: {
    PROTOTYPE: "Prototyp",
    MVP: "MVP",
    READY: "Gotowe do użycia",
  },
  requestStatus: {
    NEW: "Nowe",
    ACCEPTED: "Zaakceptowane",
    REJECTED: "Odrzucone",
  },
  home: {
    heroTitle: "Nie marnuj kodu — podaj projekt dalej",
    heroLead:
      "Każdy programista ma cmentarzysko repozytoriów. Z drugiej strony małe firmy, NGO i lokalne społeczności potrzebują prostych narzędzi. ShelfLife łączy obie strony za darmo.",
    seekerCardTitle: "Szukasz prostego narzędzia?",
    seekerCardDesc:
      "Opisz problem po polsku, bez żargonu technicznego i bez logowania. Zobaczysz 3–5 projektów wraz z uczciwą analizą „Co już ma” i „Czego brakuje”.",
    seekerCta: "Przeglądaj katalog",
    authorCardTitle: "Masz niedokończony projekt na GitHubie?",
    authorCardDesc:
      "Połącz GitHuba, wybierz repozytorium i w mniej niż 15 sekund otrzymaj polską kartę projektu oraz gotowy post na LinkedIn.",
    authorCta: "Dodaj projekt z GitHuba",
    needsCardTitle: "Nie znalazłeś dopasowania?",
    needsCardDesc:
      "Opublikuj potrzebę na Tablicy potrzeb. Programiści mogą odpowiedzieć przyciskiem „Mam rozwiązanie”.",
    needsCta: "Otwórz Tablicę potrzeb",
  },
  match: {
    whatWorksHeading: "Co już ma",
    whatMissingHeading: "Czego brakuje",
    noMatchTitle: "Brak dobrego dopasowania",
    noMatchBody:
      "Nie znaleźliśmy projektu wystarczająco bliskiego Twojej potrzebie. Możesz opublikować ją jednym kliknięciem na Tablicy potrzeb.",
    publishNeedCta: "Opublikuj na Tablicy potrzeb",
    loadingAnnouncement: "Trwa wyszukiwanie pasujących projektów...",
  },
  requestForm: {
    title: "Wyślij zapytanie do autora",
    nameLabel: "Twoje imię",
    emailLabel: "Twój adres e-mail",
    messageLabel: "Krótka wiadomość",
    consentLabel: "Zgadzam się na przekazanie mojego e-maila autorowi projektu",
    submit: "Wyślij zapytanie",
    success: "Zapytanie zostało wysłane do autora projektu.",
  },
  projectCard: {
    copyLinkedin: "Kopiuj post na LinkedIn",
    copied: "Skopiowano",
    openGithub: "Zobacz repozytorium na GitHubie",
    publishButton: "Opublikuj projekt",
  },
  needs: {
    boardTitle: "Tablica potrzeb",
    formTitle: "Dodaj potrzebę",
    listTitle: "Otwarte potrzeby",
    titleLabel: "Tytuł potrzeby",
    descriptionLabel: "Opisz, jakiego narzędzia potrzebujesz",
    tagsLabel: "Tagi (opcjonalne, oddzielone przecinkami)",
    publish: "Opublikuj potrzebę",
    publishing: "Trwa publikowanie potrzeby…",
    published: "Potrzeba została opublikowana.",
    publishError: "Nie udało się opublikować potrzeby. Spróbuj ponownie.",
    loading: "Trwa wczytywanie potrzeb…",
    loadError: "Nie udało się wczytać potrzeb. Odśwież stronę, aby spróbować ponownie.",
    empty: "Na tablicy nie ma jeszcze otwartych potrzeb.",
    responseCount: (count: number) => `Liczba odpowiedzi: ${count}`,
    viewProject: "Zobacz projekt",
    viewRepository: "Zobacz repozytorium",
    validation: {
      title: "Tytuł musi mieć od 5 do 140 znaków.",
      description: "Opis musi mieć od 15 do 2000 znaków.",
      tags: "Podaj maksymalnie 6 tagów, każdy do 40 znaków.",
    },
    respondButton: "Mam rozwiązanie",
    privacyNotice:
      "Na tablicy wyświetlamy wyłącznie treść potrzeb — nigdy nie publikujemy adresów e-mail.",
  },
  footer: {
    note: "ShelfLife · BIT Festival 2026 · Nie marnuj — podaj dalej",
  },
} as const;

export type PolishCopy = typeof pl;
