import Link from "next/link"
import { Globe, MessageCircle, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold font-serif text-gold mb-3">OLDEMONY</h3>
          <p className="text-gray-mid text-sm leading-relaxed">
            ملابس عصرية بلمسة جزائرية أصيلة. جودة عالية وتصاميم فريدة تناسب ذوقك.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-3">روابط سريعة</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-mid">
            <Link href="/" className="hover:text-gold transition-colors">الرئيسية</Link>
            <Link href="/products" className="hover:text-gold transition-colors">المنتجات</Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-3">تواصل معنا</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-mid">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Globe className="w-4 h-4" /> Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Globe className="w-4 h-4" /> Facebook
            </a>
            <a href="https://wa.me/213000000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
              <MessageCircle className="w-4 h-4" /> واتساب
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-gray-mid">
        جميع الحقوق محفوظة © {new Date().getFullYear()} OLDEMONY
      </div>
    </footer>
  )
}
