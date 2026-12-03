import { Button, Checkbox, FormControlLabel, MenuItem, TextField } from "@mui/material"
import { useTranslation } from "react-i18next"

function OrderForm({ couriers, customerName, setCustomerName, address, setAddress, price, setPrice, status, setStatus, isPaid, setIsPaid, courier, setCourier, orderId, orderHandleSubmit }) {
  const { t } = useTranslation()

  return (
    <form onSubmit={orderHandleSubmit} className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
      <TextField size="small" label={t("customerName")} value={customerName ?? ""} onChange={e => setCustomerName(e.target.value)} required />
      <TextField size="small" label={t("address")} value={address ?? ""} onChange={e => setAddress(e.target.value)} required />
      <TextField size="small" type="number" label={t("price")} value={price ?? ""} onChange={e => setPrice(e.target.value)} required />
      <TextField select size="small" label={t("status")} value={status || "pending"} onChange={e => setStatus(e.target.value)}>
        {["pending", "on_the_way", "delivered", "cancelled"].map(item => <MenuItem key={item} value={item}>{t(item)}</MenuItem>)}
      </TextField>
      <TextField select size="small" label={t("selectCourier")} value={couriers?.some(item => item._id === courier) ? courier : ""} onChange={e => setCourier(e.target.value)} required>
        {couriers?.map(item => <MenuItem key={item._id} value={item._id}>{item.fullName}</MenuItem>)}
      </TextField>
      <div className="flex items-center justify-between">
        <FormControlLabel control={<Checkbox checked={Boolean(isPaid)} onChange={e => setIsPaid(e.target.checked)} />} label={t("isPaid")} />
        <Button type="submit" variant="contained">{orderId ? t("update") : t("add")}</Button>
      </div>
    </form>
  )
}

export default OrderForm
