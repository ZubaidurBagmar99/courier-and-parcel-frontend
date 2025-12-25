import React from "react";
import { useTranslation } from "react-i18next";

export default function LangToggle() {
  const { i18n } = useTranslation();

  return (
    <div className="d-flex gap-1">
      <button
        className="btn btn-sm btn-outline-secondary"
        onClick={() => i18n.changeLanguage("en")}
      >
        EN
      </button>
      <button
        className="btn btn-sm btn-outline-secondary"
        onClick={() => i18n.changeLanguage("bn")}
      >
        BN
      </button>
    </div>
  );
}
