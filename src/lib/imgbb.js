// ImgBB upload — env-gated. Without VITE_IMGBB_API_KEY the admin form keeps the pasted URL.
export async function uploadImage(file) {
  const key = import.meta.env.VITE_IMGBB_API_KEY
  if (!key) return { ok: false, message: 'ImgBB চাবি বসানো হয়নি — ডেমো মোডে ছবির URL সরাসরি বসান।' }
  const fd = new FormData()
  fd.append('image', file)
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: 'POST', body: fd })
  const data = await res.json()
  if (!data.success) return { ok: false, message: 'ImgBB আপলোড ব্যর্থ হয়েছে।' }
  return { ok: true, url: data.data.url }
}
