import { storeUrl, type AppId, type Platform } from "@/config/apps";

function GooglePlayMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"
      />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
      />
    </svg>
  );
}

const platformInfo: Record<Platform, { store: string; live: string; Mark: () => React.JSX.Element }> = {
  android: { store: "Google Play", live: "Get it on", Mark: GooglePlayMark },
  ios: { store: "App Store", live: "Download on the", Mark: AppleMark },
};

/**
 * Store badge with equal size for both platforms. Without an official URL
 * in config/apps.ts it renders a non-interactive "Coming soon" state.
 */
export function StoreBadge({
  app,
  platform,
  onDark = false,
  appName,
}: {
  app: AppId;
  platform: Platform;
  onDark?: boolean;
  appName?: string;
}) {
  const href = storeUrl(app, platform);
  const { store, live, Mark } = platformInfo[platform];
  const base = "inline-flex h-14 w-full min-w-0 items-center gap-2.5 rounded-xl px-3 text-left";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${live} ${store}${appName ? ` — ${appName}` : ""}`}
        className={`${base} bg-ink text-white ring-1 ring-white/10 transition-transform hover:-translate-y-0.5`}
      >
        <Mark />
        <span className="min-w-0 leading-tight">
          <span className="block text-[11px] text-white/75">{live}</span>
          <span className="block truncate text-base font-semibold">{store}</span>
        </span>
      </a>
    );
  }

  return (
    <div
      className={`${base} cursor-default border border-dashed ${
        onDark ? "border-white/40 bg-white/10 text-white" : "border-primary/30 bg-surface text-ink"
      }`}
    >
      <Mark />
      <span className="min-w-0 leading-tight">
        {appName && <span className="sr-only">{appName}: </span>}
        <span className={`block whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide ${onDark ? "text-primary-soft" : "text-primary"}`}>
          Coming soon
        </span>
        <span className="block truncate text-base font-semibold">{store}</span>
      </span>
    </div>
  );
}

export function StoreBadges({ app, appName, onDark }: { app: AppId; appName?: string; onDark?: boolean }) {
  return (
    <div className="@container max-w-sm">
      <div className="grid grid-cols-1 gap-3 @[20rem]:grid-cols-2">
      <StoreBadge app={app} platform="android" appName={appName} onDark={onDark} />
      <StoreBadge app={app} platform="ios" appName={appName} onDark={onDark} />
      </div>
    </div>
  );
}
