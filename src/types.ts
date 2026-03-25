export type CacheStrategy =
  | "cache-first"
  | "network-first"
  | "stale-while-revalidate"
  | "network-only"
  | "cache-only";

export interface PWAIcon {
  src: string;
  sizes: string;
  type: string;
  purpose?: string;
}

export interface PWAMetadata {
  name?: string;
  shortName?: string;
  description?: string;
  themeColor?: string;
  backgroundColor?: string;
  display?: "standalone" | "fullscreen" | "minimal-ui" | "browser";
  startUrl?: string;
  icons?: PWAIcon[];
}

export interface RuntimeCachingConfig {
  pages?: CacheStrategy;
  images?: CacheStrategy;
  api?: CacheStrategy;
  assets?: CacheStrategy;
}

export interface OfflineCallbacks {
  onReady?: (registration: ServiceWorkerRegistration) => void;
  onInstalled?: (registration: ServiceWorkerRegistration) => void;
  onUpdateAvailable?: (registration: ServiceWorkerRegistration) => void;
  onOffline?: () => void;
  onOnline?: () => void;
  onError?: (error: unknown) => void;
}

export interface GoOfflineConfig {
  enabled?: boolean;
  debug?: boolean;
  swPath?: string;
  scope?: string;
  version?: string;
  offlinePage?: string;
  offlineImage?: string;
  precache?: string[];
  pwa?: boolean | PWAMetadata;
  runtimeCaching?: RuntimeCachingConfig;
  callbacks?: OfflineCallbacks;
}

export interface ResolvedGoOfflineConfig {
  enabled: boolean;
  debug: boolean;
  swPath: string;
  scope: string;
  version: string;
  offlinePage: string;
  offlineImage: string | null;
  precache: string[];
  pwa: false | PWAMetadata;
  runtimeCaching: Required<RuntimeCachingConfig>;
  callbacks: OfflineCallbacks;
}

export interface GoOfflineController {
  isOnline(): boolean;
  getRegistration(): ServiceWorkerRegistration | null;
  update(): Promise<void>;
  unregister(): Promise<boolean>;
  destroy(): void;
}

export interface OfflineStatusSnapshot {
  isOnline: boolean;
  isOffline: boolean;
}

export interface PWAInstallState {
  isInstallable: boolean;
  promptInstall: () => Promise<boolean>;
}

export interface GoOfflineContextValue extends OfflineStatusSnapshot, PWAInstallState {
  controller: GoOfflineController | null;
  update: () => Promise<void>;
}

export interface RuntimeMessagePayload {
  type: "GO_OFFLINE_CONFIG";
  config: {
    version: string;
    offlinePage: string;
    offlineImage: string | null;
    precache: string[];
    runtimeCaching: Required<RuntimeCachingConfig>;
    debug: boolean;
  };
}
