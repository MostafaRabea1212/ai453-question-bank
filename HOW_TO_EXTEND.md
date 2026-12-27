# دليل التوسع والتعديل السريع للمنصة (Extensible Architecture Guide)

المنصة الآن مبنية بنظام **Config-Driven** قابل للتوسع بسهولة لأي عدد من المواد والمحاضرات وملفات الـ PDF بدون تعديل كود الواجهة (`app.js` أو `analytics.js` أو `styles.css` أو قاعدة بيانات Supabase).

---

## 1. إضافة مادة جديدة في 3 خطوات فقط

1. **أضف تعريف المادة في `data/subjects_config.js`** داخل مصفوفة `window.SUBJECT_REGISTRY`:
   - حدّد `id` (حروف إنجليزية صغيرة وأرقام مثل `'nlp'` أو `'os'`).
   - حدّد الخصائص: `hasSummary`, `hasProblems`, `hasPdfs`, `hasSheet`, `hasHub`, `defaultTab`, و `hub` (لو للمادة شاشة اختيار بين بنك الأسئلة والـ PDFs).
   - قاعدة بيانات Supabase تقبل أي `id` تلقائياً، ولوحة التحليلات السرية (`analytics.js`) تقرأ اسم المادة تلقائياً من `SUBJECT_REGISTRY`.

2. **أضف ملفات المحاضرات في مجلد `data/`**:
   - كل ملف يستدعي `window.registerLecture('<subjectId>', { ... })`.
   - يدعم كل سؤال إما:
     - **اختيار من متعدد (`type: "mcq"`)**: خيارات `A`, `B`, `C`, `D` و `answer: "A"|"B"|"C"|"D"`.
     - **صح وغلط (`type: "tf"`)**: خيارات `{ T: "True (صح)", F: "False (غلط)" }` و `answer: "T"|"F"`.
   - كل سؤال يحتوي على:
     - `hintAr: { questionExplain, conceptClue, watchOut }` (تلميح وشرح للسؤال قبل الإجابة).
     - `explanationAr: { questionExplain, summary, details: [...], whyOthersWrong }` (يظهر كزر بعد الإجابة سواء صح أو غلط).

3. **ارفع ملفات الـ PDF (اختياري) وأضف `<script>` في `index.html`**:
   - ضع ملفات الـ PDF داخل `pdfs/<subjectId>/` وسجّلها في `data/lecture_pdfs.js` تحت نفس الـ `id`.
   - أضف سطر `<script src="data/...js?v=..."></script>` في `index.html` وحدّث رقم النسخة في `version.json` و `window.APP_VERSION`.

---

## 2. إضافة محاضرة جديدة لمادة موجودة

- أنشئ ملف `data/<subject>_lecN.js` بنفس القالب، وأضف ملف الـ PDF في `pdfs/<subject>/` و `data/lecture_pdfs.js`، ثم أضف `<script>` في `index.html` — ستظهر المحاضرة والـ PDF تلقائياً في القائمة الجانبية والعدادات بدون أي تعديل إضافي.
