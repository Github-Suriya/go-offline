import { defineOfflineConfig } from "go-offline";

export default defineOfflineConfig({
  offlinePage: "/offline.html",
  pwa: {
    name: "React Offline Demo",
    shortName: "React Demo",
    themeColor: "#0f172a",
    backgroundColor: "#ffffff",
    startUrl: "/"
  }
});
