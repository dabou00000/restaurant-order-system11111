# دليل رفع النظام على GitHub Pages 🚀

## الخطوات:

### 1. إنشاء حساب GitHub
- اذهب إلى [github.com](https://github.com)
- أنشئ حساب جديد

### 2. إنشاء Repository جديد
```bash
# في GitHub
1. اضغط "New repository"
2. اسم المستودع: restaurant-system
3. اختر "Public"
4. اضغط "Create repository"
```

### 3. رفع الملفات
```bash
# في مجلد المشروع
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/restaurant-system.git
git push -u origin main
```

### 4. تفعيل GitHub Pages
1. اذهب إلى Settings في Repository
2. ابحث عن "Pages"
3. في Source اختر "Deploy from a branch"
4. اختر branch: main
5. اضغط Save

### 5. النتيجة
سيكون النظام متاح على:
`https://YOUR_USERNAME.github.io/restaurant-system/`

## الملفات المطلوبة:
- `app.html` (الصفحة الرئيسية)
- `app.css` (التصميم)
- `app.js` (الوظائف)
- `qr_test.html` (اختبار QR)
- `test_system.html` (صفحة الاختبار)
- `user-management.html` (إدارة المستخدمين)
- `user-management.css`
- `user-management.js`

## ملاحظات مهمة:
- تأكد من أن جميع الملفات في المجلد الجذر
- لا تضع الملفات في مجلدات فرعية
- GitHub Pages يدعم فقط الملفات الثابتة (HTML, CSS, JS) 