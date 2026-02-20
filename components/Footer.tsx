import { Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-black mb-6">DigitalEqub</h2>
          <p className="text-gray-400 max-w-sm leading-relaxed">
            ባህላዊ እቁብን ከዘመናዊ ቴክኖሎጂ ጋር በማቀናጀት የኢትዮጵያውያንን የቁጠባ ባህል እናሳድጋለን። ደህንነቱ የተጠበቀ እና ግልጽነት ያለው ሲስተም።
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">ሊንኮች</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">ስለ እኛ</a></li>
            <li><a href="#" className="hover:text-white transition">ህግ እና ደንቦች</a></li>
            <li><a href="#" className="hover:text-white transition">የግል መረጃ ጥበቃ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">ያግኙን</h4>
          <div className="space-y-4 text-gray-400 text-sm">
            <p className="flex items-center gap-2"><Mail size={16} /> support@digitalequb.com</p>
            <p className="flex items-center gap-2"><Phone size={16} /> +251 911 000 000</p>
            <div className="flex gap-4 mt-6">
              <Facebook size={20} className="hover:text-blue-500 cursor-pointer" />
              <Twitter size={20} className="hover:text-blue-400 cursor-pointer" />
              <Instagram size={20} className="hover:text-pink-500 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 text-xs mt-10">
        © {new Date().getFullYear()} DigitalEqub. መብቱ በህግ የተጠበቀ ነው። በ Miki የተገነባ።
      </p>
    </footer>
  );
}