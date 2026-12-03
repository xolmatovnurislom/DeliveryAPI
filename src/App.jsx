import { useEffect, useState } from "react"
import { createCourier, deleteCourier, getCouriers, updateCourier } from "./services/courierService"
import CourierCard from "./components/CourierCard"
import CourierForm from "./components/CourierForm"
import OrderCard from "./components/OrderCard"
import { createOrder, deleteOrder, getOrders, updateOrder } from "./services/orderService"
import CircularProgress from '@mui/material/CircularProgress';
import { useTranslation } from "react-i18next"
import OrderForm from "./components/OrderForm"
import Header from "./components/Header"


function App () {
  const { t } = useTranslation()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [activePage, setActivePage] = useState("couriers")

  const [couriers, setCouriers] = useState([])
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [vehicle, setVehicle] = useState("")
  const [courierId, setCourierId] = useState(null)

  const [orders, setOrders] = useState([])
  const [customerName, setCustomerName] = useState("")
  const [address, setAddress] = useState("")
  const [price, setPrice] = useState("")
  const [status, setStatus] = useState("")
  const [isPaid, setIsPaid] = useState(false)
  const [courier, setCourier] = useState("")
  const [orderId , setOrderId] = useState(null)

  
  async function fetchCourier () {
    try {
      setLoading(true)
      const response = await getCouriers()
      
      setCouriers(response.data)
    } catch (error) {
      if (error.response?.status === 500) {
        setError("500 Server error")
      } else {
        console.log(error.message);
      }
    } finally {
      setLoading(false)
    }
  }

  async function fetchOrder () {
    try {
      setLoading(true)
      const response = await getOrders()
      
      setOrders(response.data)
    } catch (error) {
      if (error.response?.status === 500) {
        setError("500 Server error")
      } else {
        console.log(error.message);
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourier()
    fetchOrder()
  }, [activePage])


  async function orderHandleSubmit (e) {
    e.preventDefault()

    const newOrder = {customerName, address, price, status, isPaid, courier}

    try {
       const fullCourierObj = couriers.find((c) => c._id === courier) || null

      if (orderId) {
        const response = await updateOrder(orderId, newOrder)

        const updatedOrder = orders.map((order) => 
        order._id === orderId ? { ...response.data.order, courier: fullCourierObj } : order)

        setOrders(updatedOrder)
      } else {
        const response = await createOrder(newOrder) 

        setOrders([...orders, response.data.newOrder])
      }

      setCustomerName("")
      setAddress("")
      setPrice("")
      setStatus("")
      setIsPaid(false)
      setCourier("")
      setOrderId(null)
    } catch (error) {
      console.log(error);
    }
  }

  async function courierHandleSubmit (e) {
    e.preventDefault()

    const newCourier = {fullName, email, phone, vehicle}

    try {
      if (courierId) {
        const response = await updateCourier(courierId, newCourier)

        const updatedCourier = couriers.map((courier) => 
        courier._id === courierId ? response.data.courier : courier)

        setCouriers(updatedCourier)
      } else {
        const response = await createCourier(newCourier)  

        setCouriers([...couriers, response.data.newCourier])
      }

      setFullName("")
      setEmail("")
      setPhone("")
      setVehicle("")
      setCourierId(null)
    } catch (error) {
      console.log(error);
    }
  }


  function editCourier (courier) {
    setCourierId(courier._id)

    setFullName(courier.fullName)
    setEmail(courier.email)
    setPhone(courier.phone)
    setVehicle(courier.vehicle)
  }

  function editOrder (order) {
    setOrderId(order._id)

    setCustomerName(order.customerName)
    setAddress(order.address)
    setPrice(order.price)
    setStatus(order.status)
    setIsPaid(order.isPaid)
    setCourier(order.courier?._id || order.courier || "")
  }


  async function removeCourier (id) {
    try {
      const response = await deleteCourier(id)

      const filteredCouriers = couriers.filter((courier) => (
      courier._id !== id))

      setCouriers(filteredCouriers)

    } catch (error) {
      console.log(error);
    }
  }

  async function removeOrder (id) {
   try {
      const response = await deleteOrder(id)

      const filteredOrders = orders.filter((order) => (
      order._id !== id))

      setOrders(filteredOrders)

    } catch (error) {
      console.log(error);
    }
  }


  if (error) {
    console.log(error);
    return <h1>{error}</h1>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header setActivePage={setActivePage} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">{activePage === "couriers" ? t("couriers") : t("orders")}</h2>
          <p className="mt-1 text-sm text-slate-500">{t("pageDescription")}</p>
        </div>
        {loading ? <div className="flex justify-center py-16"><CircularProgress /></div> : (
          activePage === "couriers" ? (
            <>
              <CourierForm
                fullName={fullName}
                setFullName={setFullName}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                vehicle={vehicle}
                setVehicle={setVehicle}
                courierId={courierId}
                setCourierId={setCourierId}
                courierHandleSubmit={courierHandleSubmit}
              />
              {couriers.length === 0 ? <p className="rounded-xl bg-white p-8 text-center text-slate-500">{t("noCouriers")}</p> : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">{couriers.map(courier => <CourierCard key={courier._id} courier={courier} editCourier={editCourier} removeCourier={removeCourier} />)}</div>
              )}
            </>
          ) : (
            <>
              <OrderForm
                couriers={couriers}
                customerName={customerName}
                address={address}
                price={price}
                status={status}
                isPaid={isPaid}
                courier={courier}
                orderId={orderId}
                setCustomerName={setCustomerName}
                setAddress={setAddress}
                setPrice={setPrice}
                setStatus={setStatus}
                setIsPaid={setIsPaid}
                setCourier={setCourier}
                setOrderId={setOrderId}
                orderHandleSubmit={orderHandleSubmit}
              />
              {orders.length === 0 ? <p className="rounded-xl bg-white p-8 text-center text-slate-500">{t("noOrders")}</p> : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {orders.map(order => <OrderCard key={order._id} order={order} editOrder={editOrder} removeOrder={removeOrder} />)}
                </div>
              )}
            </>
          )
        )}
      </main>
    </div>
  )
}

export default App