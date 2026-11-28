
import { useEffect, useState } from "react"
import { getSessionId } from "../utils/GetSessionId"
import {
    History,
    RefreshCw,
    Citrus,
    Sparkles,
    Clock,
    CheckCircle2,
    AlertCircle,
    Loader2,
    Leaf
} from "lucide-react"
import Footer from "../components/Footer"

function HistoryPage() {
    const [data, setData] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        getHistory()
    }, [])

    async function getHistory() {
        try {
            setLoading(true)
            setError("")

            const session = getSessionId()

            const history = await fetch(
                `${import.meta.env.VITE_API_URL}/history`,
                {
                    headers: {
                        "X-Session-Id": session
                    }
                }
            )

            const parsed = await history.json()

            if (!history.ok) {
                throw new Error(parsed.detail || `HTTP ${history.status}`)
            }

            const list = Array.isArray(parsed)
                ? parsed
                : parsed.items || parsed.data || []

            setData(list)

        } catch (err) {
            console.error(err)
            setError(err.message || "Gagal memuat history")
        } finally {
            setLoading(false)
        }
    }

    function getStatusStyle(label) {
        const status = label?.toLowerCase()

        if (status === "ripe") {
            return {
                color: "text-orange-600",
                bg: "bg-orange-100",
                dot: "bg-orange-500"
            }
        }

        if (status === "unripe") {
            return {
                color: "text-green-600",
                bg: "bg-green-100",
                dot: "bg-green-500"
            }
        }

        if (status === "rotten") {
            return {
                color: "text-red-600",
                bg: "bg-red-100",
                dot: "bg-red-500"
            }
        }

        return {
            color: "text-gray-600",
            bg: "bg-gray-100",
            dot: "bg-gray-500"
        }
    }

    const classes = [
        {
            name: "Unripe",
            color: "bg-green-500",
            text: "text-green-600",
            key: "unripe"
        },
        {
            name: "Ripe",
            color: "bg-orange-500",
            text: "text-orange-600",
            key: "ripe"
        },
        {
            name: "Rotten",
            color: "bg-red-500",
            text: "text-red-600",
            key: "rotten"
        }
    ]

    return (
        <div className="min-h-screen bg-[#fffaf5] text-gray-800">

            <main className="max-w-6xl mx-auto px-6 py-12">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">

                    <div>
        
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                            Prediction <span className="text-orange-500">History</span>
                        </h1>

                  
                    </div>

                    <button
                        onClick={getHistory}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold rounded-xl shadow-lg shadow-orange-200 transition-all active:scale-95"
                    >
                        <RefreshCw
                            size={18}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh History
                    </button>
                </div>

               

                {/* Error */}
                {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 p-5 rounded-2xl mb-6">
                        <AlertCircle size={22} />
                        <span>{error}</span>
                    </div>
                )}

                {/* Loading */}
                {loading && data.length === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 4, 5].map((item) => (
                            <div
                                key={item}
                                className="bg-white rounded-2xl p-5 border border-orange-100 animate-pulse"
                            >
                                <div className="h-48 bg-orange-50 rounded-xl mb-5" />
                                <div className="h-5 bg-gray-100 rounded w-1/2 mb-4" />
                                <div className="h-3 bg-gray-100 rounded mb-3" />
                                <div className="h-3 bg-gray-100 rounded w-3/4" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && data.length === 0 && (
                    <div className="bg-white border border-orange-100 rounded-3xl p-12 text-center shadow-sm">

                        <div className="bg-orange-100 text-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Citrus size={40} />
                        </div>

                        <h2 className="text-2xl font-bold">
                            No History Yet
                        </h2>

                        <p className="text-gray-400 mt-3 max-w-sm mx-auto">
                            You haven't analyzed any oranges yet.
                            Upload your first image to get started!
                        </p>
                    </div>
                )}

                {/* History Cards */}
                {!loading && data.length > 0 && (
                    <>
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-xl font-bold">
                                Latest Analysis
                            </h2>

                            <span className="text-sm text-gray-400">
                                {data.length} Records
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {data.map((item, index) => {
                                const status = getStatusStyle(
                                    item.predicted_label
                                )

                                return (
                                    <div
                                        key={item.id || index}
                                        className="group bg-white border border-orange-100 rounded-3xl p-5 shadow-sm hover:shadow-xl hover:shadow-orange-100/50 hover:-translate-y-1 transition-all duration-300"
                                    >

                                        {/* Image */}
                                        <div className="relative bg-[#fffaf5] rounded-2xl overflow-hidden h-52 flex items-center justify-center">
                                            <img
                                                src={item.image_url}
                                                alt={item.predicted_label || "Orange"}
                                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                            />

                                            
                                        </div>

                                        {/* Content */}
                                        <div className="mt-5">

                                            <div className="flex justify-between items-center mb-4">
                                                <div>
                                                    <p className="text-xs text-gray-400 font-medium">
                                                      Hasil Prediksi
                                                    </p>

                                                    <h3 className="text-xl font-extrabold mt-1 uppercase">
                                                        {item.predicted_label || "Unknown"}
                                                    </h3>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-xs text-gray-400">
                                                        Confidence
                                                    </p>

                                                    <p className="text-xl font-extrabold text-orange-500">
                                                        {((item.confidence || 0) * 100).toFixed(2)}%
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Confidence Bar */}
                                            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-6">
                                                <div
                                                    className="h-full bg-orange-500 rounded-full transition-all"
                                                    style={{
                                                        width: `${(item.confidence || 0) * 100}%`
                                                    }}
                                                />
                                            </div>

                                            {/* Probabilities */}
                                            <div className="border-t border-gray-100 pt-5">
                                                <p className="text-sm font-bold mb-4">
                                                    Probablitas Klasifikasi
                                                </p>

                                                <div className="space-y-4">
                                                    {classes.map((cls) => {
                                                        const value =
                                                            item.probabilities?.[cls.key] ?? 0

                                                        return (
                                                            <div key={cls.key}>
                                                                <div className="flex justify-between text-xs mb-2">
                                                                    <span className="text-gray-500 font-medium">
                                                                        {cls.name}
                                                                    </span>

                                                                    <span className={`font-bold ${cls.text}`}>
                                                                        {(value * 100).toFixed(2)}%
                                                                    </span>
                                                                </div>

                                                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                                                    <div
                                                                        className={`${cls.color} h-full rounded-full`}
                                                                        style={{
                                                                            width: `${value * 100}%`
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                    </>
                )}

            </main>

          <Footer/>
        </div>
    )
}

export default HistoryPage
