# SP Hoodie Shop — এসপি হুডি শপ

প্রিমিয়াম হুডি ই-কমার্স শপ (বাংলা-প্রথম), React 19 + Vite + Tailwind v4, Node/Express backend, Firebase (env-gated), ImgBB, Vercel।

## চালানো
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vite build + prerender (dist/)
npm test         # cart totals + coupon smoke test
```
Backend:
```bash
cd backend && npm install && npm start   # http://localhost:4000
```

## ডেমো অ্যাকাউন্ট (লাইভে ব্যবহারের আগে পাসওয়ার্ড বদলান)
- অ্যাডমিন: `admin@sphoodie.com` / `admin123`
- কাস্টমার: `demo@sp.com` / `demo123`

## Env vars (.env.example দেখুন)
`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, `VITE_IMGBB_API_KEY`, `VITE_API_URL`। চাবি ছাড়া অ্যাপ ডেমো মোডে চলে (ব্যানারসহ) — কোনো আসল চাবি কোডে/রেপোতে নেই।

## রুট
`/`, `/shop`, `/product/:id`, `/cart`, `/checkout`, `/track`, `/login`, `/signup`, `/account`, `/admin`, `/about`, `/contact`, `/faq`, `/return-policy`

## বৈশিষ্ট্য
- ১৮টি হুডি (৳৯৫০–৳২,৪৫০), ক্যাটাগরি/সাইজ/দাম ফিল্টার, ফ্ল্যাশ ডিল কাউন্টডাউন
- কার্ট + কুপন SP10 (১০% ছাড়), ডেলিভারি ৳৬০ (৳২০০০+ ফ্রি)
- চেকআউট: COD / বিকাশ / নগদ (ট্রানজাকশন আইডি), অর্ডার আইডি SP-XXXXXX
- অর্ডার ট্র্যাক (৪ ধাপ), অ্যাডমিন ড্যাশবোর্ড (পরিসংখ্যান, SVG চার্ট, অর্ডার/পণ্য/কাস্টমার/সেটিংস, ImgBB আপলোড)

## জানা সীমা
- Firebase/ImgBB ছাড়া ডেমো মোড: তথ্য localStorage-এ থাকে, রিফ্রেশে/ডিভাইস বদলে যায় না — একই ব্রাউজারে থাকে।
- নমুনা অর্ডার/কাস্টমার "নমুনা" লেবেলসহ দেখানো হয়; আসল ফোন/ইমেইল/ঠিকানা এখনো বসানো হয়নি ("শীঘ্রই আসছে")।
- Vercel-এর `api/` ফাংশন ডেমো ডেটা দেয়; আসল অর্ডার সংরক্ষণে Firestore/ব্যাকএন্ড ডাটাবেস লাগবে।
