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
  projectImport: {
    loadingRepos: "Pobieramy repozytoria z GitHuba…",
    signInAgain: "Zaloguj się ponownie, aby połączyć się z GitHubem.",
    repoError: "Nie udało się pobrać repozytoriów.",
    retry: "Spróbuj ponownie",
    noRepos: "Na Twoim koncie GitHub nie znaleźliśmy publicznych repozytoriów.",
    filter: "Filtruj według nazwy lub opisu",
    repoLabel: "Repozytorium",
    chooseRepo: "Wybierz repozytorium",
    noMatches: "Żadne repozytorium nie pasuje do filtra.",
    generate: "Wygeneruj kartę projektu",
    retryCard: "Wygeneruj kartę ponownie",
    generating: "Generujemy kartę projektu po polsku…",
    generated: "Podgląd karty jest gotowy.",
    cardError: "Nie udało się wygenerować karty projektu.",
    linkedin: "Post na LinkedIn",
    sharedCardIssue: "Docelowy wygląd karty projektu (zgłoszenie #9)",
    edit: "Przejdź do edycji",
    editorHeading: "Edycja karty projektu",
    editorPending: "Szkic jest gotowy. Formularz edycji będzie dostępny w kolejnym etapie.",
    back: "Wróć do podglądu",
  },
  needs: {
    boardTitle: "Tablica potrzeb",
    respondButton: "Mam rozwiązanie",
    privacyNotice:
      "Na tablicy wyświetlamy wyłącznie treść potrzeb — nigdy nie publikujemy adresów e-mail.",
  },
  footer: {
    note: "ShelfLife · BIT Festival 2026 · Nie marnuj — podaj dalej",
  },
} as const;

export type PolishCopy = typeof pl;
