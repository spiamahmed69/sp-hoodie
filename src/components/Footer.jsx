import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="text-white font-bold text-lg">SP Hoodie Shop</p>
          <p className="mt-2 text-stone-400">প্রিমিয়াম হুডি, সারা দেশে ক্যাশ অন ডেলিভারি।</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-2">শপ</p>
          <ul className="space-y-1">
            <li><Link to="/shop" className="hover:text-white">সব হুডি</Link></li>
            <li><Link to="/shop?cat=Men" className="hover:text-white">পুরুষ</Link></li>
            <li><Link to="/shop?cat=Women" className="hover:text-white">মহিলা</Link></li>
            <li><Link to="/shop?badge=Flash" className="hover:text-white">ফ্ল্যাশ ডিল</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-2">সহায়তা</p>
          <ul className="space-y-1">
            <li><Link to="/track" className="hover:text-white">অর্ডার ট্র্যাক</Link></li>
            <li><Link to="/faq" className="hover:text-white">জিজ্ঞাসা</Link></li>
            <li><Link to="/return-policy" className="hover:text-white">রিটার্ন নীতি</Link></li>
            <li><Link to="/contact" className="hover:text-white">যোগাযোগ</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-2">যোগাযোগ</p>
          <p className="text-stone-400">ফোন / ইমেইল: শীঘ্রই আসছে</p>
          <p className="text-stone-400 mt-1">পেমেন্ট: ক্যাশ অন ডেলিভারি, বিকাশ, নগদ</p>
        </div>
      </div>
      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">© ২০২৬ SP Hoodie Shop — সর্বস্বত্ব সংরক্ষিত</div>
    </footer>
  )
}
