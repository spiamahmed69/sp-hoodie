import { Link } from 'react-router-dom'

function Page({ title, children }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-stone-900">{title}</h1>
      <div className="bg-white rounded-2xl p-6 shadow-sm mt-5 space-y-4 text-stone-700 leading-relaxed">{children}</div>
    </div>
  )
}

export function About() {
  return (
    <Page title="আমাদের সম্পর্কে">
      <p>SP Hoodie Shop বাংলাদেশের একটি অনলাইন হুডি শপ। আমরা ভালো মানের কটন ফ্লিস হুডি সাশ্রয়ী দামে পৌঁছে দিতে চাই সারা দেশে।</p>
      <p>আমাদের কালেকশনে আছে পুরুষ, মহিলা, ইউনিসেক্স, ওভারসাইজড ও জিপার হুডি — প্রতিদিনের ব্যবহার থেকে শীতের ভারী হুডি পর্যন্ত।</p>
      <p>অর্ডার করুন অনলাইনে, পেমেন্ট করুন ক্যাশ অন ডেলিভারি, বিকাশ বা নগদে।</p>
    </Page>
  )
}

export function Contact() {
  return (
    <Page title="যোগাযোগ">
      <p>কোনো প্রশ্ন থাকলে নিচের মাধ্যমে যোগাযোগ করুন।</p>
      <p><strong>ফোন:</strong> শীঘ্রই আসছে</p>
      <p><strong>ইমেইল:</strong> শীঘ্রই আসছে</p>
      <p><strong>ঠিকানা:</strong> শীঘ্রই আসছে</p>
      <p className="text-sm text-stone-500">আসল যোগাযোগের তথ্য শীঘ্রই এখানে বসানো হবে।</p>
      <Link to="/faq" className="inline-block text-orange-600 font-semibold">সাধারণ জিজ্ঞাসা দেখুন →</Link>
    </Page>
  )
}

export function Faq() {
  const qas = [
    ['ডেলিভারি কতদিন লাগে?', 'ঢাকার ভেতরে ২৪–৪৮ ঘণ্টা, ঢাকার বাইরে ২–৪ দিন।'],
    ['ক্যাশ অন ডেলিভারি আছে কি?', 'হ্যাঁ, সারা দেশে ক্যাশ অন ডেলিভারি উপলব্ধ। বিকাশ ও নগদেও পেমেন্ট করা যায়।'],
    ['ডেলিভারি চার্জ কত?', '৳৬০। ৳২০০০ বা তার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি।'],
    ['সাইজ বদলানো যাবে কি?', 'হ্যাঁ, ৭ দিনের মধ্যে অব্যবহৃত পণ্য বদল বা রিটার্ন করা যায়। বিস্তারিত রিটার্ন নীতিতে দেখুন।'],
    ['অর্ডার কীভাবে ট্র্যাক করব?', 'অর্ডার আইডি দিয়ে ট্র্যাক পেজ থেকে অর্ডারের অবস্থা দেখা যায়।'],
  ]
  return (
    <Page title="সাধারণ জিজ্ঞাসা">
      {qas.map(([q, a]) => (
        <div key={q} className="border-b last:border-0 pb-3">
          <p className="font-bold text-stone-900">{q}</p>
          <p className="mt-1">{a}</p>
        </div>
      ))}
    </Page>
  )
}

export function ReturnPolicy() {
  return (
    <Page title="রিটার্ন নীতি">
      <p>পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে রিটার্ন বা বদল করা যায়, যদি পণ্যটি অব্যবহৃত ও আসল অবস্থায় থাকে।</p>
      <p>ভুল সাইজ, ভুল পণ্য বা ত্রুটিপূর্ণ পণ্য পেলে ডেলিভারি চার্জ ছাড়াই বদল করে দেওয়া হয়।</p>
      <p>রিটার্ন করতে অর্ডার আইডিসহ যোগাযোগ পেজের মাধ্যমে জানাতে হবে। টাকা ফেরতের ক্ষেত্রে পেমেন্ট পদ্ধতি অনুযায়ী ৩–৫ কর্মদিবস লাগতে পারে।</p>
    </Page>
  )
}
