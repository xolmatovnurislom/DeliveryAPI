import axios from "axios"

const API = import.meta.env.VITE_API_URL + "couriers"

export const getCouriers = () => {
    return axios.get(API)
}

export const createCourier = (courier) => {
    return axios.post(API, courier)
}

export const updateCourier = (id, courier) => {
    return axios.put(`${API}/${id}`, courier)
}

export const deleteCourier = (id) => {
    return axios.delete(`${API}/${id}`)
}