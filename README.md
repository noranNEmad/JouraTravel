# 🌴 IN Trip Platform (منصة إن تريب للرحلات والسياحة)

منصة متكاملة لتنظيم وحجز رحلات السياحة الداخلية والترفيهية (مثل موقع in-trip.com تماماً) مع نظام كامل للصلاحيات (**Admin** و **User**) وقاعدة بيانات **PostgreSQL** مجانية واقتصادية.

---

## 🚀 التقنيات المستخدمة (Tech Stack)

* **الواجهة الأمامية (Frontend):** React + Vite + Tailwind CSS + Lucide Icons (تصميم عصري متجاوب بالكامل باللغة العربية مع خط Cairo).
* **الواجهة الخلفية (Backend):** ASP.NET Core (.NET 10) Web API + Entity Framework Core.
* **الأمان والمصادقة (Auth):** ASP.NET Core Identity + JWT Bearer Tokens مع نظام الصلاحيات (Admin vs User Roles).
* **قاعدة البيانات (Database):** 
  * **PostgreSQL 16** (الأساسية للـ Production والـ Docker بدون أي تكلفة إضافية).
  * **SQLite** (مدمجة اختيارياً للتطوير المحلي السريع بدون الحاجة لتثبيت سيرفر خارجي).
* **الحاويات والنشر (Deployment):** Docker + Docker Compose + Nginx Reverse Proxy.

---

## 👥 حسابات تسجيل الدخول التجريبية (Demo Accounts)

تم تجهيز قاعدة البيانات ببيانات أولية كاملة وحسابين جاهزين، كما يوجد زر (1-Click Fill) في نافذة الدخول للتجربة الفورية:

### 1. حساب مدير النظام (Admin):
* **البريد:** `admin@jouratravel.com`
* **كلمة المرور:** `AdminPassword123!`
* **الصلاحيات:** 
  * الوصول للوحة التحكم (`/admin`).
  * إضافة وتعديل وحذف الرحلات والأسعار والبرامج اليومية ورفع الصور.
  * استعراض كافة طلبات الحجز وتأكيدها أو إلغائها مع استعادة المقاعد تلقائياً.
  * استعراض إحصائيات المبيعات والأرباح وإجمالي المستخدمين.

### 2. حساب المستخدم العادي (User):
* **البريد:** `user@jouratravel.com`
* **كلمة المرور:** `UserPassword123!`
* **الصلاحيات:** 
  * تصفح وفلترة والبحث في الرحلات.
  * حجز الرحلات وتحديد عدد الأفراد والتاريخ والملاحظات.
  * استعراض صفحة "حجوزاتي" وتتبع حالة طلبات الحجز (قيد المراجعة / مؤكد / ملغي).

---

## 💻 طريقة التشغيل المحلي (Local Development)

### 1. تشغيل الـ Backend:
```bash
cd InTrip.API
dotnet run
```
* سيعمل السيرفر على: `http://localhost:5000`
* سيقوم تلقائياً بإنشاء قاعدة البيانات وزرع البيانات الأولية (رحلات دهب، سيوة، شرم، النوبة، الغردقة، الفيوم...).

### 2. تشغيل الـ Frontend:
```bash
cd InTrip.Client
npm run dev
```
* افتح المتصفح على: `http://localhost:3000`

---

## 🚢 النشر على السيرفر الاقتصادي (Production Deployment on VPS)

لنشر المشروع بالكامل على سيرفر Ubuntu VPS الاقتصادي (400 جنيه شهرياً):

1. انسخ المشروع إلى السيرفر.
2. قم بتشغيل الأمر التالي:
```bash
docker compose up -d --build
```
3. سيعمل السيرفر بالكامل:
   * قاعدة بيانات PostgreSQL تعمل تلقائياً داخل حاوية خفيفة تستهلك ~60MB فقط من الرام.
   * الـ API يعمل ومربوط بالداتابيز.
   * الموقع يعمل عبر Nginx على المنفذ 80 ومربوط بالـ API.

---

## 📂 هيكل المجلدات

```
d:\.net\InTripe/
├── InTrip.API/              # كود الـ Backend (.NET Web API)
│   ├── Controllers/         # Auth, Trips, Bookings, Categories, Stats
│   ├── Data/                # DbContext & Seeding Initial Data
│   ├── DTOs/                # Data Transfer Objects
│   ├── Models/              # Database Models (Trip, Booking, User, Destination...)
│   └── Dockerfile           # Multi-stage production build
│
├── InTrip.Client/           # كود الـ Frontend (React + Tailwind)
│   ├── src/
│   │   ├── components/      # Navbar, Hero, TripCard, Modals, AdminDashboard...
│   │   ├── api.js           # Axios API Client & JWT Interceptor
│   │   └── App.jsx          # Main application logic
│   ├── nginx.conf           # Reverse Proxy configuration
│   └── Dockerfile           # Frontend production image
│
└── docker-compose.yml       # تشغيل السيرفر والداتابيز والموقع بضغطة واحدة
```
