import axios from "axios";

export const api = axios.create({
    baseURL: "http://kt.polytech.edu.kz/api/v1",
})