
import { Citrus, BrainCircuit, Sparkles, Leaf } from "lucide-react"
import Footer from "../components/Footer"

function AboutPage() {
    return (
        <div className="min-h-screen bg-[#fffaf5] text-gray-800">
            <main className="max-w-4xl mx-auto px-6 py-20">

                <div className="text-center">

                    <div className="bg-orange-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-200">
                        <Citrus size={42} />
                    </div>

                    <h1 className="text-4xl font-extrabold">
                        About<span className="text-orange-500">Jerukin</span>
                    </h1>

                    <p className="text-gray-500 leading-relaxed mt-5 max-w-2xl mx-auto">
                        Jerukin adalah aplikasi berbasis kecerdasan buatan (AI)
                        yang dirancang untuk mengklasifikasikan kualitas buah
                        jeruk menggunakan teknologi pengolahan citra dan
                        deep learning. Cukup unggah foto jeruk, dan model AI
                        kami akan menganalisis kondisi buah tersebut secara otomatis.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mt-14">

                    <div className="bg-white border border-orange-100 rounded-2xl p-6">
                        <BrainCircuit className="text-orange-500 mb-4" size={30} />

                        <h2 className="font-bold text-lg mb-2">
                            Arsitektur ResNet50
                        </h2>

                        <p className="text-gray-500 text-sm leading-relaxed">
                            Aplikasi ini menggunakan ResNet50, yaitu
                            arsitektur jaringan saraf konvolusional (CNN)
                            yang digunakan untuk ekstraksi fitur dan
                            klasifikasi gambar.
                        </p>
                    </div>

                    <div className="bg-white border border-orange-100 rounded-2xl p-6">
                        <Leaf className="text-green-500 mb-4" size={30} />

                        <h2 className="font-bold text-lg mb-2">
                            3 Kategori Klasifikasi
                        </h2>

                        <p className="text-gray-500 text-sm leading-relaxed">
                            Model AI mengklasifikasikan buah jeruk ke dalam
                            tiga kategori, yaitu Mentah (Unripe), Matang
                            (Ripe), dan Busuk (Rotten), beserta tingkat
                            keyakinan dari setiap hasil prediksi.
                        </p>
                    </div>

                </div>

            </main>

            <Footer />
        </div>
    )
}

export default AboutPage
