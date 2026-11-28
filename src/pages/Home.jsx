
import { useState } from "react"
import { getSessionId } from "../utils/GetSessionId"
import {
    Upload,
    Image as ImageIcon,
    Sparkles,
    Loader2,
    CheckCircle2,
    AlertCircle,
    RotateCcw,
    Leaf,
    Citrus
} from "lucide-react"
import Footer from "../components/Footer"

function HomePage() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState("")
    const [preview, setPreview] = useState(null)

    function handleFile(e) {
        const file = e.target.files?.[0]

        if (!file) return

        if (!file.type.startsWith("image/")) {
            setError("File harus berupa gambar.")
            return
        }

        setData(file)
        setPreview(URL.createObjectURL(file))
        setResult(null)
        setError("")
    }

    async function sendData() {
        if (!data) {
            setError("Silakan pilih foto jeruk terlebih dahulu.")
            return
        }

        try {
            setLoading(true)
            setError("")

            const sessionId = getSessionId()
            const form = new FormData()

            form.append("file", data)

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/predict`,
                {
                    method: "POST",
                    headers: {
                        "X-Session-Id": sessionId
                    },
                    body: form
                }
            )

            const parsed = await response.json()

            if (!response.ok) {
                throw new Error(parsed.detail || "Prediction failed")
            }

            setResult(parsed)

        } catch (error) {
            console.error(error)
            setError(error.message || "Terjadi kesalahan saat memproses gambar.")
        } finally {
            setLoading(false)
        }
    }

    function reset() {
        setData(null)
        setPreview(null)
        setResult(null)
        setError("")
    }

    const probabilities = result?.probabilities

    const classes = [
        {
            name: "Unripe",
            value: probabilities?.unripe ?? 0,
            color: "bg-green-500",
            text: "text-green-600"
        },
        {
            name: "Ripe",
            value: probabilities?.ripe ?? 0,
            color: "bg-orange-500",
            text: "text-orange-600"
        },
        {
            name: "Rotten",
            value: probabilities?.rotten ?? 0,
            color: "bg-red-500",
            text: "text-red-600"
        }
    ]

    return (
        <div className="min-h-screen bg-[#fffaf5] text-gray-800">

            {/* Hero */}
            <main className="max-w-5xl mx-auto px-6 py-14">

                <div className="text-center mb-12">

                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                        Deteksi Kualitas Jeruk
                        <span className="block text-orange-500">
                            Secara Instan.
                        </span>
                    </h1>

                    <p className="text-gray-500 mt-5 max-w-xl mx-auto leading-relaxed">
                        Unggah foto jerukmu dan biarkan model AI kami menganalisis
                        kondisinya. Dapatkan hasil klasifikasi yang akurat hanya
                        dalam beberapa detik.
                    </p>
                </div>

                {/* Upload Card */}
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-orange-100/40 p-6 md:p-8">

                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-bold">
                                    Upload Image
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    Pilih gambar jeruk untuk di analisis
                                </p>
                            </div>

                            <div className="bg-orange-50 p-3 rounded-xl text-orange-500">
                                <ImageIcon size={24} />
                            </div>
                        </div>

                        {/* Upload Area */}
                        <label className="relative flex flex-col items-center justify-center border-2 border-dashed border-orange-200 hover:border-orange-400 hover:bg-orange-50/50 rounded-2xl min-h-64 cursor-pointer transition-all overflow-hidden">

                            {preview ? (
                                <div className="w-full p-4">
                                    <img
                                        src={preview}
                                        alt="Orange preview"
                                        className="w-full h-56 object-contain rounded-xl"
                                    />
                                    <p className="text-center text-sm text-gray-500 mt-3">
                                        {data?.name}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center text-center p-6">
                                    <div className="bg-orange-100 text-orange-500 p-5 rounded-2xl mb-5">
                                        <Upload size={32} />
                                    </div>

                                    <h3 className="font-bold text-lg">
                                        Drop your image here
                                    </h3>

                                    <p className="text-sm text-gray-400 mt-2">
                                        or click to browse your files
                                    </p>

                                    <span className="text-xs text-gray-400 mt-5 bg-gray-100 px-4 py-2 rounded-full">
                                        PNG, JPG, JPEG supported
                                    </span>
                                </div>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFile}
                            />
                        </label>

                        {/* Error */}
                        {error && (
                            <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-xl mt-4 text-sm">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={sendData}
                                disabled={loading || !data}
                                className="flex-1 flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-orange-200"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Menganalisis...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={19} />
                                        Analisis
                                    </>
                                )}
                            </button>

                            {data && (
                                <button
                                    onClick={reset}
                                    disabled={loading}
                                    className="px-5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                                    title="Reset"
                                >
                                    <RotateCcw size={20} />
                                </button>
                            )}
                        </div>


                    </div>

                    {/* Result */}
                    {result && (
                        <div className="mt-8 bg-white rounded-3xl border border-orange-100 shadow-xl shadow-orange-100/40 p-6 md:p-8">

                            <div className="flex items-center gap-2 text-green-600 mb-6">
                                <CheckCircle2 size={21} />
                                <span className="font-semibold text-sm">
                                    Analysis Completed
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold mb-6">
                                Hasil Prediksi
                            </h2>

                            <div className="bg-orange-50 rounded-2xl p-6 text-center mb-8">
                                <p className="text-sm text-gray-500 mb-2">
                                    Terdeteksi
                                </p>

                                <h3 className="text-4xl font-extrabold text-orange-500 uppercase">
                                    {result?.label}
                                </h3>

                                <div className="mt-5 inline-flex items-center gap-2 bg-white px-5 py-3 rounded-xl shadow-sm">
                                    <Sparkles size={17} className="text-orange-500" />
                                    <span className="text-sm text-gray-500">
                                        Confidence:
                                    </span>
                                    <span className="font-bold text-gray-800">
                                        {(result.confidence * 100).toFixed(2)}%
                                    </span>
                                </div>
                            </div>

                            <h3 className="font-bold mb-5">
                                Probablitas Klasifikasi
                            </h3>

                            <div className="space-y-6">
                                {classes.map((item) => (
                                    <div key={item.name}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-semibold text-sm">
                                                {item.name}
                                            </span>
                                            <span className={`font-bold text-sm ${item.text}`}>
                                                {(item.value * 100).toFixed(2)}%
                                            </span>
                                        </div>

                                        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${item.color} rounded-full transition-all duration-700`}
                                                style={{
                                                    width: `${item.value * 100}%`
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {result?.image_url && (
                                <div className="mt-8 pt-6 border-t border-gray-100">
                                    <p className="text-sm font-semibold mb-3">
                                        Processed Image
                                    </p>
                                    <img
                                        src={result.image_url}
                                        alt="Processed orange"
                                        className="w-full max-h-72 object-contain rounded-xl bg-gray-50"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>



            <Footer />
        </div>
    )
}

export default HomePage
