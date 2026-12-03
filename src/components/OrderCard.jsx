import { Button, Chip, Paper } from "@mui/material"
import { useTranslation } from "react-i18next"

function OrderCard({ order, editOrder, removeOrder }) {
  const { t } = useTranslation()

  return (
    <Paper elevation={0} className="rounded-xl border border-slate-200 p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-slate-800">{order.customerName}</p>
          <p className="mt-1 text-sm text-slate-500">{order.address}</p>
        </div>
        <Chip
          size="small"
          label={t(order.status) || order.status}
          color={order.status === "delivered" ? "success" : "default"}
        />
      </div>

      <div className="space-y-2 border-t border-slate-100 py-3 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">{t("price")}</span>
          <span className="font-medium">{Number(order.price || 0).toLocaleString()}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">{t("payment")}</span>
          <span>{order.isPaid ? t("paid") : t("notPaid")}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">{t("courier")}</span>
          <span className="text-right">{order.courier?.fullName || "—"}</span>
        </div>
        {order.courier?.phone && (
          <div className="flex justify-between gap-3">
            <span className="text-slate-500">{t("phone")}</span>
            <span>{order.courier.phone}</span>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
        <Button size="small" onClick={() => editOrder(order)}>{t("edit")}</Button>
        <Button size="small" color="error" onClick={() => removeOrder(order._id)}>{t("delete")}</Button>
      </div>
    </Paper>
  )
}

export default OrderCard
