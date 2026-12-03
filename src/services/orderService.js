import axios from "axios"

const API = import.meta.env.VITE_API_URL + "orders"

export const getOrders = () => {
    return axios.get(API)
}

export const createOrder = (order) => {
    return axios.post(API, order)
}

export const updateOrder = (id, order) => {
    return axios.put(`${API}/${id}`, order)
}

export const deleteOrder = (id) => {
    return axios.delete(`${API}/${id}`)
}