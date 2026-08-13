import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Business Backup & Data Protection in Morocco | AURIX",
    description:
      "Automated business backups, monitoring and data recovery for small and medium-sized businesses in Morocco.",
  },
  nav: {
    home: "Home",
    howItWorks: "How It Works",
    service: "Service",
    security: "Security",
    faq: "FAQ",
    contact: "Contact",
    cta: "Free Backup Audit",
    language: "Language",
  },
  hero: {
    badge: "Automated backup & data protection for Moroccan businesses",
    titleLine1: "Your business data.",
    titleLine2: "Automatically protected.",
    subtitle:
      "We automate your backups, monitor them continuously, and help you recover your important business data when you need it.",
    ctaPrimary: "Get a Free Backup Audit",
    ctaSecondary: "See How It Works",
    trust: "No complicated setup. No manual backups. Just reliable protection.",
    chipRecovery: "Recovery test passed",
    chipEncrypted: "Encrypted storage",
    dashboard: {
      title: "Backup Status",
      subtitle: "Live monitoring",
      rows: [
        { label: "Last backup", value: "Successful", status: "success" },
        { label: "Files protected", value: "12,540" },
        { label: "Storage used", value: "85 GB" },
        { label: "Recovery test", value: "Successful", status: "success" },
        { label: "System status", value: "Protected", status: "success" },
      ],
    },
  },
  problem: {
    eyebrow: "The risk",
    title: "What happens when your data disappears?",
    intro:
      "Most Moroccan businesses run on manual backups — if they run any at all. Files are copied to a USB drive, a laptop, or nowhere. Until the day it matters.",
    note: "A backup is only useful if it exists, works, and can actually be restored.",
    claim: "We don't just create backups. We verify that they work.",
    risks: [
      {
        title: "Computer failure",
        description:
          "A dead hard drive, a broken laptop, or a crashed server can erase years of work overnight.",
      },
      {
        title: "Malware or ransomware",
        description:
          "One infected device can lock or destroy your files — even the ones you thought were safe.",
      },
      {
        title: "Accidental deletion",
        description:
          "A wrong click, an overwritten file, or an emptied folder. It happens more often than you think.",
      },
      {
        title: "Hardware or physical damage",
        description:
          "Fire, water, theft, or power surges can take away the only copy of your data.",
      },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "How it works in five simple steps.",
    subtitle: "Five simple steps. No technical knowledge required from your team.",
    steps: [
      {
        title: "Connect",
        description: "We connect your important computers, servers, or folders.",
      },
      {
        title: "Automate",
        description: "Backups run automatically according to your schedule.",
      },
      {
        title: "Encrypt",
        description: "Your data is protected during transfer and storage.",
      },
      {
        title: "Monitor",
        description: "We monitor backup health and detect failures.",
      },
      {
        title: "Recover",
        description: "When something goes wrong, we help restore your data.",
      },
    ],
  },
  dashboard: {
    eyebrow: "Monitoring",
    title: "Always know your backups are working.",
    subtitle: "A clear view of your backup infrastructure, updated continuously.",
    overview: "Infrastructure Overview",
    live: "Live",
    metrics: [
      {
        label: "Backup health",
        value: 98,
        suffix: "%",
        hint: "Last 30 days",
        status: "success",
      },
      { label: "Successful backups", value: 124, hint: "This month" },
      { label: "Failed backups", value: 2, hint: "This month", status: "warning" },
      { label: "Devices protected", value: 18 },
    ],
    storage: { label: "Storage", used: "245 GB", total: "1 TB", percent: 24 },
    recovery: { label: "Last recovery test", value: "Today" },
    charts: {
      activity: {
        title: "Backup activity",
        hint: "Last 7 days",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        values: [8, 12, 10, 14, 9, 13, 11],
      },
      storage: {
        title: "Storage usage",
        hint: "Monthly growth (GB)",
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        values: [120, 150, 170, 190, 220, 245],
      },
      success: {
        title: "Backup success rate",
        hint: "Last 30 days",
        value: "98%",
        legend: "124 successful · 2 failed",
      },
    },
  },
  backupDemo: {
    eyebrow: "Live demo",
    title: "See your backup run, live.",
    subtitle:
      "A quick preview of how every file is protected — step by step, no setup required.",
    runButton: "Run Backup Demo",
    runningButton: "Running…",
    rerunButton: "Run Again",
    complete: "Backup completed. Your data is protected.",
    note: "Front-end demonstration only — no files leave your computer.",
    stages: ["Client Files", "Encrypting", "Cloud Backup", "Protected"],
    statuses: [
      "Scanning files…",
      "Encrypting data…",
      "Uploading backup…",
      "Backup completed ✓",
    ],
  },
  features: {
    eyebrow: "Why AURIX",
    title: "Protection without the complexity.",
    subtitle: "Built for small and medium-sized businesses. No IT team required.",
    cards: [
      {
        title: "Automatic",
        description: "No employee needs to remember to back up files.",
      },
      {
        title: "Monitored",
        description: "We know when a backup fails — and we act on it.",
      },
      {
        title: "Encrypted",
        description: "Business data is protected during storage and transfer.",
      },
      {
        title: "Recoverable",
        description: "We regularly test restoration, so recovery actually works.",
      },
      {
        title: "Managed",
        description: "We take care of the technical side. You focus on your business.",
      },
      {
        title: "Affordable",
        description: "Designed specifically for small and medium businesses.",
      },
    ],
  },
  security: {
    eyebrow: "Security",
    title: "Your data deserves more than a USB drive.",
    intro:
      "Business data is protected with industry-standard practices, adapted to your infrastructure and requirements.",
    practices: [
      {
        title: "Encryption",
        description: "Data can be encrypted during transfer and while at rest in storage.",
      },
      {
        title: "Access control",
        description: "Access to backups is limited to authorized people and protected by strong authentication.",
      },
      {
        title: "Backup isolation",
        description: "Backups are kept separate from production systems, limiting the impact of malware.",
      },
      {
        title: "Retention policies",
        description: "Keep copies for as long as you need, with automatic retention and clean-up.",
      },
      {
        title: "Automated backups",
        description: "Backups run on schedule without depending on human memory.",
      },
      {
        title: "Recovery testing",
        description: "We test that your data can actually be restored — not just backed up.",
      },
      {
        title: "Monitoring",
        description: "Backup health is tracked continuously so failures are caught early.",
      },
    ],
    note: "Security practices are designed according to the customer's infrastructure and requirements.",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Simple, predictable pricing.",
    subtitle: "One plan. Everything included.",
    planName: "Business Backup",
    from: "Starting from",
    currency: "MAD",
    month: "/ month",
    includes: "What's included",
    features: [
      "Automatic backups",
      "Encrypted storage",
      "Backup monitoring",
      "Failure alerts",
      "Recovery assistance",
      "Monthly backup report",
      "Recovery testing",
    ],
    cta: "Request a Free Audit",
    footnote:
      "Final pricing depends on the amount of data, number of devices, storage requirements and retention period.",
  },
  audit: {
    eyebrow: "Free backup audit",
    title: "Find out if your business can recover its data.",
    subtitle:
      "We'll review your current backup setup and identify the biggest risks — free of charge.",
    form: {
      name: "Name",
      company: "Company",
      phone: "Phone / WhatsApp",
      email: "Email",
      computers: "Number of computers",
      computersOptions: ["1", "2–5", "6–20", "More than 20"],
      data: "Approximate amount of important data",
      dataOptions: ["Less than 50 GB", "50–250 GB", "250 GB – 1 TB", "More than 1 TB"],
      method: "Current backup method",
      methodOptions: [
        "No backup",
        "Manual / USB drive",
        "External hard drive",
        "Cloud service",
        "I don't know",
      ],
      message: "Message (optional)",
      submit: "Request My Free Audit",
      required: "This field is required.",
      emailError: "Please enter a valid email address.",
    },
    success: "Thank you.",
    successNote: "We'll contact you to arrange your backup audit.",
    error: "Something went wrong. Please try again or contact us on WhatsApp.",
    privacy:
      "We use your details only to contact you about your backup audit. No spam.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common questions.",
    subtitle: "Everything you need to know before getting started.",
    items: [
      {
        q: "Do I need to install a server?",
        a: "No. The solution adapts to the infrastructure you already have. We can work with your existing computers, servers, or cloud services — nothing needs to be replaced.",
      },
      {
        q: "How often are backups performed?",
        a: "Backup schedules are configured according to your business needs — daily, several times a day, or at specific times. Most businesses run daily automatic backups.",
      },
      {
        q: "What happens if a backup fails?",
        a: "We monitor every backup. If one fails, we detect it and you receive an alert. We then fix the cause before your data is at risk.",
      },
      {
        q: "Can you recover deleted files?",
        a: "Yes. We apply retention policies that keep previous versions of your files, so accidentally deleted or overwritten files can be recovered.",
      },
      {
        q: "Is my data encrypted?",
        a: "Yes. Encryption can be applied during transfer and while your data is stored, keeping it unreadable to anyone without proper access.",
      },
      {
        q: "Do you support cloud and local backups?",
        a: "The architecture can support different storage strategies — cloud, local, or a combination — depending on your requirements and infrastructure.",
      },
      {
        q: "How much does it cost?",
        a: "Pricing depends on the amount of data, number of devices, storage requirements and retention period. After a free audit, you receive a clear quote with no surprises.",
      },
    ],
  },
  cta: {
    titleLine1: "Don't wait until your data is gone.",
    titleLine2: "Protect your business data before you need to recover it.",
    ctaPrimary: "Get Your Free Backup Audit",
    ctaSecondary: "Contact Us on WhatsApp",
    whatsappMessage: "Hello, I'd like to know more about your business backup service.",
  },
  footer: {
    tagline: "Automated backup & data protection for Moroccan businesses.",
    linksTitle: "Company",
    contactTitle: "Contact",
    contact: {
      email: "aurixdataprotection@gmail.com",
      whatsapp: "+212 713122657",
      location: "Morocco",
    },
    socialTitle: "Follow us",
    privacy: "Privacy Policy",
    rights: "All rights reserved.",
  },
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "Last updated: August 2026",
    sections: [
      {
        heading: "What we collect",
        body: "When you request a backup audit, we collect the information you provide in the form: your name, company, contact details, and details about your current backup setup.",
      },
      {
        heading: "How we use it",
        body: "We use this information only to contact you about the backup audit you requested and to prepare a proposal. We do not sell or share your data with third parties.",
      },
      {
        heading: "Data protection",
        body: "Your information is handled with the same care as the backups we provide: access is limited to our team and protected with appropriate security measures.",
      },
      {
        heading: "Contact",
        body: "For any question about this policy, contact us by email or WhatsApp.",
      },
    ],
  },
  portal: {
    eyebrow: "AURIX Portal",
    title: "Client Backup Management",
    subtitle: "Manage your backups, storage, and recovery from one place.",
    nav: {
      overview: "Overview",
      backup: "Backup",
      setup: "Setup",
      storage: "Storage",
      recovery: "Recovery",
    },
    auth: {
      eyebrow: "AURIX Portal",
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to your account to manage your backups.",
      signupTitle: "Create your account",
      signupSubtitle:
        "Set up a secure account to access your backup management portal.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Yassine Alaoui",
      emailLabel: "Email address",
      emailPlaceholder: "you@company.com",
      passwordLabel: "Password",
      passwordPlaceholder: "Minimum 8 characters",
      confirmLabel: "Confirm password",
      confirmPlaceholder: "Repeat your password",
      signIn: "Sign in",
      createAccount: "Create account",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      signUpLink: "Create one",
      signInLink: "Sign in",
      requiredError: "This field is required.",
      emailError: "Enter a valid email address.",
      passwordLengthError: "Password must be at least 8 characters.",
      matchError: "Passwords do not match.",
      accountExistsError:
        "An account with this email already exists. Try signing in instead.",
      invalidCredentialsError:
        "Email or password is incorrect. Check your details or create an account.",
      nameError: "Enter your full name.",
      back: "Back to dashboard",
      demoNote:
        "Demo account — data is stored locally in your browser only.",
      logout: "Log out",
      loggedInAs: "Signed in as",
      welcome: "Welcome",
      showPassword: "Show password",
      hidePassword: "Hide password",
    },
    overview: {
      title: "Welcome back.",
      subtitle:
        "A quick view of your backup environment and shortcuts to manage it.",
      stats: [
        { label: "Devices protected", value: "12", hint: "+1 this month" },
        { label: "Backups stored", value: "486", hint: "in the last 30 days" },
        { label: "Storage used", value: "2.4 TB", hint: "of 5 TB" },
        { label: "Recovery points", value: "97", hint: "ready to restore" },
      ],
      quickTitle: "Quick actions",
      quickIntro: "Jump straight to the task you need.",
      quick: [
        {
          title: "Configure backup",
          description: "Choose Private, Cloud, or Hybrid and set it up.",
          href: "/dashboard/backup/setup",
        },
        {
          title: "Manage storage",
          description: "Add capacity and review your destinations.",
          href: "/dashboard/backup/storage",
        },
        {
          title: "Restore data",
          description: "Pick a recovery point and restore your files.",
          href: "/dashboard/backup/recovery",
        },
        {
          title: "Browse plans",
          description: "Compare the three available backup options.",
          href: "/dashboard/backup",
        },
      ],
      plansTitle: "Choose your backup plan",
      plansIntro: "Three options, one guarantee — your data is recoverable.",
      configure: "Configure",
      recommended: "Recommended",
    },
    plans: [
      {
        id: "private",
        name: "Private Backup",
        tagline: "Your data stays on your own infrastructure.",
        description:
          "A dedicated Linux backup server — on your premises or on our managed hardware — with private storage, encryption, and a schedule you control.",
        features: [
          "Dedicated Linux backup server",
          "Private storage (RAID / NAS / VPS)",
          "AES-256 encryption",
          "Flexible retention",
        ],
      },
      {
        id: "cloud",
        name: "Public Cloud Backup",
        tagline: "Off-site copies on the world's leading clouds.",
        description:
          "Automated backups to Azure, AWS, or Google Cloud with region control, encryption, and retention that you define.",
        features: [
          "Azure, AWS, or Google Cloud",
          "Configurable cloud region",
          "Cloud-side encryption",
          "Configurable retention",
        ],
      },
      {
        id: "hybrid",
        name: "Hybrid Backup",
        tagline: "Private on-premises copies plus a cloud secondary.",
        description:
          "The best of both worlds: a local Linux backup server for fast recovery and a public cloud copy for off-site safety.",
        features: [
          "Private Linux backup server",
          "Cloud secondary copy",
          "Replication frequency control",
          "Dual-location protection",
        ],
      },
    ],
    setup: {
      title: "Backup configuration",
      subtitle:
        "Define how your backups are taken, stored, and protected.",
      switchTitle: "Backup type",
      configTitle: "Configuration",
      encryptionLabel: "Encryption",
      encryptionOn: "AES-256 enabled",
      encryptionOff: "Not enabled",
      practiceNote:
        "We recommend keeping encryption enabled. All backups are protected with AES-256 during transfer and storage.",
      privateFields: [
        {
          label: "Backup server",
          options: [
            "AURIX Linux server — managed",
            "AURIX Linux server — self-managed",
          ],
        },
        {
          label: "Private storage",
          options: ["On-premise RAID", "NAS", "Dedicated VPS", "External drive"],
        },
        {
          label: "Storage capacity",
          options: ["500 GB", "1 TB", "2 TB", "5 TB"],
        },
        {
          label: "Retention",
          options: ["7 days", "30 days", "90 days", "180 days", "1 year"],
        },
        {
          label: "Backup schedule",
          options: ["Every hour", "Every 6 hours", "Daily", "Weekly"],
        },
      ],
      cloudFields: [
        {
          label: "Provider",
          options: ["Azure", "AWS", "Google Cloud"],
        },
        {
          label: "Cloud storage configuration",
          placeholder: "storage-account / bucket",
        },
        {
          label: "Region",
          options: [
            "Europe (West)",
            "Europe (North)",
            "US East",
            "US West",
            "Middle East",
          ],
        },
        {
          label: "Retention",
          options: ["7 days", "30 days", "90 days", "180 days", "1 year"],
        },
        {
          label: "Backup schedule",
          options: ["Every hour", "Every 6 hours", "Daily", "Weekly"],
        },
      ],
      hybridFields: [
        {
          label: "Private Linux backup server",
          options: [
            "AURIX Linux server — managed",
            "AURIX Linux server — self-managed",
          ],
        },
        {
          label: "Public cloud secondary copy",
          options: ["Azure", "AWS", "Google Cloud"],
        },
        {
          label: "Replication frequency",
          options: ["Every hour", "Every 6 hours", "Daily"],
        },
        {
          label: "Retention",
          options: ["30 days", "90 days", "180 days", "1 year"],
        },
      ],
      save: "Save configuration",
      saving: "Saving…",
      savedTitle: "Configuration saved.",
      savedNote:
        "Your backup plan has been saved. Review your storage destinations or run a recovery.",
      editAgain: "Edit again",
      toStorage: "Go to Storage",
      toRecovery: "Go to Recovery",
      backToPlans: "Back to backups",
    },
    storage: {
      title: "Storage management",
      subtitle: "Review capacity and destinations for your backups.",
      usedLabel: "Used",
      freeLabel: "Free",
      destinationsTitle: "Storage destinations",
      destinationsIntro: "Where your backup data currently lives.",
      destinations: [
        { name: "AURIX Private Server", kind: "Private", percent: 64 },
        { name: "Azure Blob Storage", kind: "Cloud", percent: 21 },
        { name: "Google Cloud Storage", kind: "Cloud", percent: 9 },
        { name: "Reserved capacity", kind: "Buffer", percent: 6 },
      ],
      addTitle: "Add a storage destination",
      addLabel: "Address / name",
      addPlaceholder: "e.g. AWS S3 bucket — my-bucket",
      addButton: "Add storage",
      added: "Storage added.",
      totalCapacity: "Total capacity — 5 TB",
      storageNote:
        "Adding a destination here is a demonstration — no external connection is made.",
    },
    recovery: {
      title: "Restore & recovery",
      subtitle: "Pick a recovery point and restore your data.",
      pointsTitle: "Recovery points",
      pointsIntro: "Available snapshots of your environment.",
      points: [
        { label: "Full system", time: "Today — 02:00", size: "1.9 TB" },
        { label: "Full system", time: "Yesterday — 02:00", size: "1.9 TB" },
        { label: "Files & folders", time: "Today — 10:35", size: "340 GB" },
        { label: "Database", time: "Today — 06:00", size: "120 GB" },
      ],
      typeTitle: "Restore method",
      typeLabel: "Restore type",
      typeOptions: ["Full system", "Files & folders", "Database"],
      restoreButton: "Start restore",
      restoring: "Restoring…",
      restoredTitle: "Recovery completed.",
      restoredNote:
        "The selected snapshot has been restored. Our team can assist if anything looks unexpected.",
      restoreAgain: "Restore another point",
    },
  },
};
