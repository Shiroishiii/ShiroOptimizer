import { useState, useEffect } from 'react'

export function useSystemInfo(interval = 2000) { 
    const [data, setData] = useState({
        cpu: null,
        ram: null,
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            const cpu = await window.shiro.getCpuUsage()
            const ram = await window.shiro.getRamUsage()
            setData({ cpu, ram })
            setLoading(false)
        }
        fetchData()
        const timer = setInterval(fetchData, interval)
        return () => clearInterval(timer)
    }, [interval])

    return { ...data, loading }
}