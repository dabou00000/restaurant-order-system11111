# دليل رفع النظام على Netlify 🚀

## الطريقة الأولى: Drag & Drop (الأسهل)

### 1. إنشاء حساب Netlify
- اذهب إلى [netlify.com](https://netlify.com)
- سجل حساب جديد

### 2. رفع الملفات
1. اذهب إلى Dashboard
2. اضغط "Sites"
3. اسحب مجلد المشروع كاملاً إلى المنطقة المخصصة
4. انتظر حتى يتم الرفع

### 3. النتيجة
سيكون النظام متاح على رابط مثل:
`https://random-name.netlify.app`

## الطريقة الثانية: ربط GitHub

### 1. رفع المشروع على GitHub أولاً
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/restaurant-system.git
git push -u origin main
```

### 2. ربط Netlify بـ GitHub
1. في Netlify Dashboard
2. اضغط "New site from Git"
3. اختر GitHub
4. اختر Repository
5. اضغط "Deploy site"

## المميزات:
- ✅ مجاني تماماً
- ✅ تحديث تلقائي عند تغيير الكود
- ✅ SSL مجاني
- ✅ نطاق فرعي مجاني
- ✅ سريع جداً

## إعدادات مهمة:
- Build command: اتركه فارغ
- Publish directory: اتركه فارغ (أو `/`)
- Main file: `app.html` 