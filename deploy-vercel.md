# دليل رفع النظام على Vercel 🚀

## الطريقة الأولى: Vercel CLI

### 1. تثبيت Vercel CLI
```bash
npm install -g vercel
```

### 2. تسجيل الدخول
```bash
vercel login
```

### 3. رفع المشروع
```bash
# في مجلد المشروع
vercel
```

### 4. اتبع التعليمات
- اضغط Enter للموافقة على الإعدادات الافتراضية
- اختر "No" لـ Override settings
- انتظر حتى يتم الرفع

## الطريقة الثانية: من الموقع

### 1. إنشاء حساب Vercel
- اذهب إلى [vercel.com](https://vercel.com)
- سجل حساب جديد

### 2. رفع الملفات
1. اضغط "New Project"
2. اختر "Upload"
3. اسحب مجلد المشروع
4. اضغط "Deploy"

## الطريقة الثالثة: ربط GitHub

### 1. رفع المشروع على GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/restaurant-system.git
git push -u origin main
```

### 2. ربط Vercel بـ GitHub
1. في Vercel Dashboard
2. اضغط "New Project"
3. اختر Repository
4. اضغط "Deploy"

## المميزات:
- ✅ مجاني تماماً
- ✅ سريع جداً
- ✅ SSL مجاني
- ✅ نطاق فرعي مجاني
- ✅ تحديث تلقائي
- ✅ CDN عالمي

## النتيجة:
سيكون النظام متاح على:
`https://restaurant-system.vercel.app` 