import { Button } from "@mui/material"
import { useTranslation } from "react-i18next"

function CourierCard({ courier, editCourier, removeCourier }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div>
        <h2 className="font-semibold text-slate-800">{courier.fullName}</h2>
        <p className="text-sm text-slate-500">{courier.email}</p>
        <p className="mt-1 text-sm text-slate-600">{courier.phone} · {courier.vehicle}</p>
      </div>
      <div className="flex gap-2">
        <Button size="small" variant="outlined" onClick={() => editCourier(courier)}>{t("edit")}</Button>
        <Button size="small" color="error" variant="outlined" onClick={() => removeCourier(courier._id)}>{t("delete")}</Button>
      </div>
    </div>
  )
}

export default CourierCard
