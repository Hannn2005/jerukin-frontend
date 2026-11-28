import { Citrus } from "lucide-react"


function Footer() {
    return (
        <footer className="border-t border-orange-100 mt-10 bg-white">
            <div className="max-w-5xl mx-auto px-6 py-7 flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="flex items-center gap-2 text-gray-500">
                    <Citrus size={17}/>
                    <span className="text-sm font-semibold">
                        Jerukin
                    </span>
                </div>

                <p className="text-xs text-gray-400">
                    Resnet50 Orange Quality Classification
                </p>
            </div>
        </footer>
    )
}

export default Footer