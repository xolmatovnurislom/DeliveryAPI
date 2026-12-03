import { Button } from "@mui/material"
import { useTranslation } from "react-i18next"
import i18n from "../services/i18n"

function Header({ setActivePage }) {
  const { t } = useTranslation()

  function changeLng(lang) {
    i18n.changeLanguage(lang)
    localStorage.setItem("language", lang)
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Delivery Dashboard</h1>
          <p className="text-sm text-slate-500">{t("subtitle")}</p>
        </div>
        <div className="flex items-center gap-2">
          <nav className="mr-2 flex gap-1">
            <Button size="small" onClick={() => setActivePage("couriers")}>{t("couriers")}</Button>
            <Button size="small" onClick={() => setActivePage("orders")}>{t("orders")}</Button>
          </nav>
          <Button size="small" variant={i18n.language === "uz" ? "contained" : "outlined"} onClick={() => changeLng("uz")}>UZ</Button>
          <Button size="small" variant={i18n.language === "en" ? "contained" : "outlined"} onClick={() => changeLng("en")}>EN</Button>
        </div>
      </div>
    </header>
  )
}

export default Header
