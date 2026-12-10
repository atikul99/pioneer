import { Noto_Serif_Bengali } from "next/font/google";
import OrderForm from './components/OrderForm';
import ProductJsonLd from "./components/ProductJsonLd";
import Image from "next/image";

const notoSerif = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function Home() {
  return (
    <>
      <ProductJsonLd />
      <div className="px-5 py-5 bg-green-700">
        <div className="max-w-5xl mx-auto text-right">
          <a
          className="inline-block border-2 rounded-full px-5 py-2 border-white/60 text-white"
            href="tel:+8801870709024">+8801870709024</a>
        </div>
      </div>

      {/* Hero Section */}

      <div className="bg-green-700 px-5 pt-5 pb-16 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className='flex flex-wrap gap-4 items-center'>
            <div className='sm:flex-1'>
              <h1 className={`${notoSerif.className} text-2xl xl:text-5xl font-extrabold leading-[1.35]`}>
                বেশি ফলনের জন্য পাইওনিয়ার P3355 হাইব্রিড ভুট্টা বীজ
              </h1>
              <p className="max-w-80 mt-4">সিলড প্যাকেটে অরিজিনাল পাইওনিয়ার বীজ। ২ কেজির প্যাকেটে সরাসরি আপনার ঠিকানায়।</p>
              <div className="flex gap-4 items-center mt-6">
                <a href="#order" className="inline-block bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-300">
                  অর্ডার করতে চাই
                </a>
                
                <a href="#grow" className="inline-block bg-g2 border-2 border-white/60 px-5 py-1.5 rounded-lg font-semibold">
                  চাষের নিয়ম দেখুন
                </a>
              </div>
            </div>
            <div className='sm:flex-1'>
              <div className="w-full rotate-12">
                <Image
                  src="/hero-img.png"
                  alt="Website Banner"
                  width={1200}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}

      <section className="pt-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className={`${notoSerif.className} mb-3 text-3xl font-bold`}>
            কেন P3355 বেছে নেবেন
          </h2>
          <p className="lead mb-8 text-gray-600">
            হাইব্রিড জাত, তাই প্রতিটি দানা একই মানের হয়।
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 border-t-3 border-orange-400">
            <div className="pt-5 pb-5 border-b border-r border-orange-100">
              <h3 className={`${notoSerif.className} mb-2 text-xl font-semibold`}>
                উচ্চ ফলন সম্ভাবনা
              </h3>
              <p className="text-gray-600">
                হাইব্রিড জাত, সঠিক পরিচর্যায় প্রতি বিঘায় ভালো ফলন পাওয়া যায়।
              </p>
            </div>

            <div className="pt-5 pb-5 pl-5 border-b border-orange-100">
              <h3 className={`${notoSerif.className} mb-2 text-xl font-semibold`}>
                নামী কোম্পানির বীজ
              </h3>
              <p className="text-gray-600">
                পাইওনিয়ার ব্র্যান্ডের বীজ, সিল করা প্যাকেটে আসে।
              </p>
            </div>

            <div className="pt-5 pb-5 border-b border-r border-orange-100">
              <h3 className={`${notoSerif.className} mb-2 text-xl font-semibold`}>
                সুষম গাছ ও ভুট্টা
              </h3>
              <p className="text-gray-600">
                গাছ ও ভুট্টার আকার প্রায় একরকম হওয়ায় সংগ্রহ সহজ।
              </p>
            </div>
            <div className="pt-5 pb-5 pl-5 border-b border-orange-100">
              <h3 className={`${notoSerif.className} mb-2 text-xl font-semibold`}>
                ফিড ও মিলের চাহিদা
              </h3>
              <p className="text-gray-600">
                পোলট্রি ও ফিড মিলে ভুট্টার বাজার সারা বছর থাকে।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grow Section */}

      <section id="grow" className="pt-16 pb-16">
        <div className="max-w-5xl mx-auto px-4 flex gap-15">
          <div className="flex-1">
            <h2 className={`${notoSerif.className} text-4xl font-bold mb-2`}>বীজের তথ্য</h2>
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="text-slate-500 py-3 border-b border-slate-200">ব্র্যান্ড</td>
                  <td className="py-3 border-b border-slate-200">পাইওনিয়ার</td>
                </tr>
                <tr>
                  <td className="text-slate-500 py-3 border-b border-slate-200">জাত</td>
                  <td className="py-3 border-b border-slate-200">P3355 হাইব্রিড</td>
                </tr>
                <tr>
                  <td className="text-slate-500 py-4 border-b border-slate-200">ফসল</td>
                  <td className="py-4 border-b border-slate-200">ভুট্টা</td>
                </tr>
                <tr>
                  <td className="text-slate-500 py-4 border-b border-slate-200">প্যাকেট</td>
                  <td className="py-4 border-b border-slate-200">২ কেজি</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex-1">
            <h2 className={`${notoSerif.className} text-4xl font-bold mb-2`}>চাষের সহজ নিয়ম</h2>
            <ol className="mb-4">
              <li className="py-3 pl-12 border-b border-slate-200 relative [counter-increment:s] before:content-[counter(s,bengali)] before:absolute before:left-0 before:top-[11px] before:w-8 before:h-8 before:rounded-full before:bg-green-600 before:text-white before:grid before:place-items-center before:font-bold before:text-base">ভালো নিকাশযুক্ত জমি ভালোভাবে চাষ ও মই দিয়ে তৈরি করুন।</li>
              <li className="py-3 pl-12 border-b border-slate-200 relative [counter-increment:s] before:content-[counter(s,bengali)] before:absolute before:left-0 before:top-[11px] before:w-8 before:h-8 before:rounded-full before:bg-green-600 before:text-white before:grid before:place-items-center before:font-bold before:text-base">সারি থেকে সারি আনুমানিক ৬০ সেমি, গাছ থেকে গাছ ২০–২৫ সেমি দূরত্বে প্রতি গর্তে ১টি বীজ বপন করুন।</li>
              <li className="py-3 pl-12 border-b border-slate-200 relative [counter-increment:s] before:content-[counter(s,bengali)] before:absolute before:left-0 before:top-[11px] before:w-8 before:h-8 before:rounded-full before:bg-green-600 before:text-white before:grid before:place-items-center before:font-bold before:text-base">বীজ বপনের আগে জমিতে সার প্রয়োগ করুন এবং প্রয়োজনমতো সেচ দিন।</li>
              <li className="py-3 pl-12 border-b border-slate-200 relative [counter-increment:s] before:content-[counter(s,bengali)] before:absolute before:left-0 before:top-[11px] before:w-8 before:h-8 before:rounded-full before:bg-green-600 before:text-white before:grid before:place-items-center before:font-bold before:text-base">আগাছা নিয়মিত পরিষ্কার করুন এবং পোকা-রোগ দেখলে দ্রুত ব্যবস্থা নিন।</li>
            </ol>
            <p className="text-base text-slate-500">এটি সাধারণ নির্দেশনা। সারের মাত্রা ও বপনের সময় আপনার এলাকার কৃষি কর্মকর্তার পরামর্শ অনুযায়ী ঠিক করুন।</p>
          </div>
        </div>
      </section>

      {/* Order form (client component) */}

      <OrderForm />

      <footer className="bg-green-600 text-white/80 text-center text-sm py-4">
        © ২০২৭ Urno IT. সর্বস্বত্ব সংরক্ষিত।
      </footer>
    </>
  );
}