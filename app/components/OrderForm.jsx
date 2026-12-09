'use client';

import { useState } from 'react';

const PRODUCT_PRICE = 2200;
const DELIVERY_CHARGE = 100;

export default function OrderForm() {
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState('idle');

  const subtotal = quantity * PRODUCT_PRICE;
  const total = subtotal + DELIVERY_CHARGE;

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => Math.max(1, prev - 1));

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('loading');

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, quantity }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error();
      setStatus('success');
      form.reset();
      setQuantity(1);
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="order" className="bg-gradient-to-b from-lime-200 to-green-500 px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-center font-bold text-g1 border border-dashed border-yellow-500 bg-cream rounded-lg px-3 py-2 mb-5">
          অর্ডার করতে নিচের ফর্মটি পূরণ করুন
        </h2>

        <form onSubmit={handleSubmit} id="f" className="bg-white rounded-xl shadow p-5 space-y-4">
          <h3 className="font-bold text-lg">বিলিং ডিটেইলস</h3>

          {/* Honeypot: মানুষ দেখবে না, বট পূরণ করবে */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          <label className="block text-sm font-medium">
            আপনার নাম *
            <input
              name="name"
              required
              className="mt-1 w-full border rounded-lg border-slate-200 px-3 py-2 focus:outline-none"
              placeholder="আপনার নাম লিখুন"
            />
          </label>

          <label className="block text-sm font-medium">
            আপনার মোবাইল নম্বর *
            <input
              name="phone"
              required
              pattern="01[3-9][0-9]{8}"
              inputMode="numeric"
              className="mt-1 w-full border rounded-lg border-slate-200 px-3 py-2 focus:outline-none"
              placeholder="01XXXXXXXXX"
            />
          </label>

          <label className="block text-sm font-medium">
            আপনার সম্পূর্ণ ঠিকানা *
            <textarea
              name="address"
              required
              rows={2}
              className="mt-1 w-full border rounded-lg border-slate-200 px-3 py-2 focus:outline-none"
              placeholder="গ্রাম/মহল্লা, থানা, জেলা"
            ></textarea>
          </label>

          <div className="border rounded-lg border-slate-200 p-3 text-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold">পাইওনিয়ার P3355 (২ কেজি)</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={decrement}
                  disabled={quantity <= 1}
                  id="m"
                  className="w-8 h-8 rounded bg-slate-200 font-bold cursor-pointer"
                >
                  −
                </button>
                <span id="q" className="w-6 text-center font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={increment}
                  id="p"
                  className="w-8 h-8 rounded bg-slate-200 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex justify-between">
              <span>সাবটোটাল</span>
              <span id="sub">৳{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>ডেলিভারি চার্জ</span>
              <span>৳{DELIVERY_CHARGE}</span>
            </div>
            <div className="flex justify-between font-bold text-base border-t border-slate-200 pt-2">
              <span>সর্বমোট</span>
              <span id="tot">৳{total}</span>
            </div>
            <p className="text-xs text-slate-500">
              ক্যাশ অন ডেলিভারি – পণ্য হাতে পেয়ে টাকা পরিশোধ করুন।
            </p>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-green-600 hover:bg-g1 text-white font-bold py-3 rounded-lg text-lg cursor-pointer disabled:opacity-60"
          >
            {status === 'loading' ? 'পাঠানো হচ্ছে...' : 'অর্ডার কনফার্ম করুন'}
          </button>

          {status === 'success' && (
            <p className="text-center text-green-600 font-semibold">
              ধন্যবাদ! আপনার অর্ডার গ্রহণ করা হয়েছে, শীঘ্রই আমরা কল করবো।
            </p>
          )}

          {status === 'error' && (
            <p className="text-center text-red-600 font-semibold">
              দুঃখিত, অর্ডার পাঠানো যায়নি। আবার চেষ্টা করুন।
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
