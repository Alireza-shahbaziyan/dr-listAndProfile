
# Docter Page 🩺

یک پروژه‌ی پیشرفته‌ی فرانت‌اند برای نمایش و جستجوی دکترها با امکانات متعدد و ریسپانسیو، طراحی‌شده با React 19، Redux Toolkit، TailwindCSS و React Hook Form.

---

## 🚀 نحوه اجرا

### 1. نصب پکیج‌ها

```bash
npm install
````

### 2. اجرا در محیط توسعه

```bash
npm run dev
```

### 3. ساخت نسخه نهایی

```bash
npm run build
```

---


## 🗂️ ساختار پوشه‌ها

```bash
src/
├── app/                       # store, slices و thunkهای اصلی
├── assets/                   # تصاویر و SVGها
├── components/               # کامپوننت‌های عمومی (ریسپانسیو و دسکتاپ)
├── DoctorListCmps/           # لیست، فیلتر، و کارت دکترها
├── fonts/                    # فونت‌ها (IRANSans)
├── handlers/                 # handleهای extraReducers
├── hooks/                    # هوک‌های سفارشی (مانند useDoctorsData)
├── lib/                      # کانفیگ axios
├── MobileComponents/         # کامپوننت‌های خاص موبایل
├── Pages/                    # صفحات اصلی (لیست دکتر، پروفایل، موبایل)
├── services/                 # تماس‌های API (دریافت دکتر و فیلتر)
├── styles/                   # فایل‌های استایل جهانی
├── utils/                    # توابع کمکی و utility
└── main.jsx                  # فایل entry اصلی

```

---

## 🌐 مسیرهای اصلی

* `/` : صفحه اصلی لیست دکترها
* `/doctor/:id` : صفحه پروفایل دکتر
* `/mobile/doctor/:id` : صفحه پروفایل نسخه موبایل

---

## 🔧 متغیرهای محیطی

در `.env` از این متغیرها استفاده شده:

```env
VITE_API_BASE_URL=https://api.example.com
```

برای نمونه، از `.env.example` استفاده کنید.

---

## 📜 اسکریپت‌های NPM

| اسکریپت           | توضیح                      |
| ----------------- | -------------------------- |
| `npm run dev`     | اجرای لوکال با Vite        |
| `npm run build`   | ساخت نسخه production       |
| `npm run preview` | پیش‌نمایش نسخه production  |
| `npm run lint`    | بررسی eslint برای کل پروژه |

---

## فیلتر کردن دکترها

برای مشاهده و ویرایش کامپوننت فیلترها، به مسیر زیر مراجعه کنید:
`src/DoctorListCmps/Filters/FiltersGrid.jsx`
در این فایل، برای هر فیلتر یک تابع `handler` تعریف شده که هنگام تغییر مقدار فیلتر، آدرس URL را نیز به‌روزرسانی می‌کند.

سپس به مسیر زیر بروید:
`src/hooks/useDoctorsData.js`
در این فایل، با استفاده از `useSearchParams` تغییرات URL دریافت شده و لیست دکترها بر اساس آن به‌روزرسانی می‌شود.

---


## 🧪 پوشش تست و lint

✅ تنظیمات eslint به‌صورت کامل انجام شده (در `eslint.config.js`)

🚧 تست واحد (unit test) هنوز پیاده‌سازی نشده. اگر قصد توسعه بیشتر دارید، پیشنهاد Jest یا Vitest است.

---
# 👨‍💻 Developers

- Alireza shahbaziyan 
[GitHub](https://github.com/Alireza-shahbaziyan)
[Email](alireza@shahbaziyan.site)


---

## 📄 لایسنس

MIT License © 2025 HEALIFA
