import axios from "axios";
import { useEffect } from "react";

export const useFetch = (url, setData, setLoading) => {


    useEffect(() => {
    async function getData(url) {
        try {
            const request = await axios.get(url)
            const data = await request.data
            setData(data.events);
            setLoading(false)
        } catch (error) {
            console.error(error);
        }
    }

    getData(url)
  }, [url, setData, setLoading])
}