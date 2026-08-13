export type Locale = "en" | "ar";

export type Status = "success" | "warning";

export interface HeroRow {
  label: string;
  value: string;
  status?: Status;
}

export interface Metric {
  label: string;
  value: number;
  suffix?: string;
  hint?: string;
  status?: Status;
}

export interface ChartData {
  title: string;
  hint: string;
  values: number[];
}

export interface ActivityChart extends ChartData {
  days: string[];
}

export interface StorageChart extends ChartData {
  labels: string[];
}

export interface SuccessChart {
  title: string;
  hint: string;
  value: string;
  legend: string;
}

export interface ConfigField {
  label: string;
  placeholder?: string;
  options?: string[];
}

export type BackupPlanId = "private" | "cloud" | "hybrid";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    howItWorks: string;
    service: string;
    security: string;
    faq: string;
    contact: string;
    cta: string;
    language: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: string;
    chipRecovery: string;
    chipEncrypted: string;
    dashboard: {
      title: string;
      subtitle: string;
      rows: HeroRow[];
    };
  };
  problem: {
    eyebrow: string;
    title: string;
    intro: string;
    note: string;
    claim: string;
    risks: { title: string; description: string }[];
  };
  how: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  dashboard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    overview: string;
    live: string;
    metrics: Metric[];
    storage: { label: string; used: string; total: string; percent: number };
    recovery: { label: string; value: string };
    charts: {
      activity: ActivityChart;
      storage: StorageChart;
      success: SuccessChart;
    };
  };
  backupDemo: {
    eyebrow: string;
    title: string;
    subtitle: string;
    runButton: string;
    runningButton: string;
    rerunButton: string;
    complete: string;
    note: string;
    stages: string[];
    statuses: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { title: string; description: string }[];
  };
  security: {
    eyebrow: string;
    title: string;
    intro: string;
    practices: { title: string; description: string }[];
    note: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    planName: string;
    from: string;
    currency: string;
    month: string;
    includes: string;
    features: string[];
    cta: string;
    footnote: string;
  };
  audit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      company: string;
      phone: string;
      email: string;
      computers: string;
      data: string;
      method: string;
      message: string;
      computersOptions: string[];
      dataOptions: string[];
      methodOptions: string[];
      submit: string;
      required: string;
      emailError: string;
    };
    success: string;
    successNote: string;
    error: string;
    privacy: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  cta: {
    titleLine1: string;
    titleLine2: string;
    ctaPrimary: string;
    ctaSecondary: string;
    whatsappMessage: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    contactTitle: string;
    contact: { email: string; whatsapp: string; location: string };
    socialTitle: string;
    privacy: string;
    rights: string;
  };
  privacy: {
    title: string;
    lastUpdated: string;
    sections: { heading: string; body: string }[];
  };
  portal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nav: {
      overview: string;
      backup: string;
      setup: string;
      storage: string;
      recovery: string;
    };
    auth: {
      eyebrow: string;
      loginTitle: string;
      loginSubtitle: string;
      signupTitle: string;
      signupSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      passwordLabel: string;
      passwordPlaceholder: string;
      confirmLabel: string;
      confirmPlaceholder: string;
      signIn: string;
      createAccount: string;
      noAccount: string;
      haveAccount: string;
      signUpLink: string;
      signInLink: string;
      requiredError: string;
      emailError: string;
      passwordLengthError: string;
      matchError: string;
      accountExistsError: string;
      invalidCredentialsError: string;
      nameError: string;
      back: string;
      demoNote: string;
      logout: string;
      loggedInAs: string;
      welcome: string;
      showPassword: string;
      hidePassword: string;
    };
    overview: {
      title: string;
      subtitle: string;
      stats: { label: string; value: string; hint: string }[];
      quickTitle: string;
      quickIntro: string;
      quick: { title: string; description: string; href: string }[];
      plansTitle: string;
      plansIntro: string;
      configure: string;
      recommended: string;
    };
    plans: {
      id: BackupPlanId;
      name: string;
      tagline: string;
      description: string;
      features: string[];
    }[];
    setup: {
      title: string;
      subtitle: string;
      switchTitle: string;
      configTitle: string;
      encryptionLabel: string;
      encryptionOn: string;
      encryptionOff: string;
      practiceNote: string;
      privateFields: ConfigField[];
      cloudFields: ConfigField[];
      hybridFields: ConfigField[];
      save: string;
      saving: string;
      savedTitle: string;
      savedNote: string;
      editAgain: string;
      toStorage: string;
      toRecovery: string;
      backToPlans: string;
    };
    storage: {
      title: string;
      subtitle: string;
      usedLabel: string;
      freeLabel: string;
      destinationsTitle: string;
      destinationsIntro: string;
      destinations: { name: string; kind: string; percent: number }[];
      addTitle: string;
      addLabel: string;
      addPlaceholder: string;
      addButton: string;
      added: string;
      totalCapacity: string;
      storageNote: string;
    };
    recovery: {
      title: string;
      subtitle: string;
      pointsTitle: string;
      pointsIntro: string;
      points: { label: string; time: string; size: string }[];
      typeTitle: string;
      typeLabel: string;
      typeOptions: string[];
      restoreButton: string;
      restoring: string;
      restoredTitle: string;
      restoredNote: string;
      restoreAgain: string;
    };
  };
}
