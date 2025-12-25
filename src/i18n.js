import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      home: "Home",
      customerDashboard: "My Parcels",
      agentDashboard: "Agent Dashboard",
      adminPanel: "Admin Panel",
      login: "Login",
      logout: "Logout",
      getStarted: "Get Started",
    },
  },
  bn: {
    translation: {
      home: "হোম",
      customerDashboard: "আমার পার্সেল",
      agentDashboard: "এজেন্ট ড্যাশবোর্ড",
      adminPanel: "অ্যাডমিন প্যানেল",
      login: "লগইন",
      logout: "লগআউট",
      getStarted: "শুরু করুন",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
