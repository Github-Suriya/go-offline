import { defineOfflineConfig } from "go-offline";

export default defineOfflineConfig({
  offlinePage: "/offline.html",
  debug: false,
  pwa: {
    name: "Go Offline App",
    shortName: "Offline App",
    themeColor: "#0f172a",
    backgroundColor: "#ffffff",
    display: "standalone",
    startUrl: "/"
  }
});
