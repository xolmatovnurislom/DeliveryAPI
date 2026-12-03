import { Button, TextField } from "@mui/material"
import { useTranslation } from "react-i18next"

function CourierForm({ fullName, setFullName, email, setEmail, phone, setPhone, vehicle, setVehicle, courierId, courierHandleSubmit }) {
  const { t } = useTranslation()

  return (
    <form onSubmit={courierHandleSubmit} className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
      <TextField size="small" label={t("fullName")} value={fullName} onChange={e => setFullName(e.target.value)} required />
      <TextField size="small" type="email" label={t("email")} value={email} onChange={e => setEmail(e.target.value)} required />
      <TextField size="small" label={t("phone")} value={phone} onChange={e => setPhone(e.target.value)} required />
      <TextField size="small" label={t("vehicle")} value={vehicle} onChange={e => setVehicle(e.target.value)} required />
      <Button type="submit" variant="contained">{courierId ? t("update") : t("add")}</Button>
    </form>
  )
}

export default CourierForm
