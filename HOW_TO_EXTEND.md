# معمارية المنصة ودليل الإضافة والتعديل والحذف والتحديث (Architecture & CRUD Guide)

المنصة مبنية بالكامل بنظام **Registry & Config-Driven Architecture** بدون أي أكواد ثابتة لأسماء المواد داخل محرك التطبيق (`app.js` أو `analytics.js` أو `owner_dashboard.js`)، مع تحميل كسول (`On-Demand Lazy Loading`) للملفات و `KaTeX` و `PDF.js`.

---

## 1. خريطة السجلات المركزية (Registries)

| المكوّن | السجل العام | أين يُعرَّف | وظيفته |
|---|---|---|---|
| المواد والأقسام | `window.SUBJECT_REGISTRY` | `data/subjects_config.js` | مصدر الحقيقة الوحيد لجميع المواد والبطاقات والأوضاع |
| المحاضرات والأسئلة والمسائل | `window.registerLecture(subjectId, obj)` | `data/<subj>_lecN.js` | تسجيل محاضرة (تلخيص + MCQ/TF + مسائل الكشكول) |
| الشيتات المحلولة | `window.registerSheet(subjectId, obj)` | `data/<subj>_sheet*.js` | تسجيل شيت محلول (يدعم `compactExamLayout` و `parts` و `notebook`) |
| امتحانات الميدتيرم | `window.registerMidterm(subjectId, obj)` | `data/<subj>_midterm.js` | تسجيل امتحان ميدتيرم تفاعلي مستقل الإحصائيات (MCQ + مسائل) |
| ملفات PDF | `window.LECTURE_PDFS[subjectId]` | `data/lecture_pdfs.js` | قائمة ملفات السلايدز والعملي والشيتات |
| الريكوردات الصوتية | `window.LECTURE_RECORDINGS[subjectId]` | `data/lecture_recordings.js` | ربط الصوتيات المحلية أو الروابط بالمحاضرات |
| جدول الامتحانات والعدّاد | `window.EXAM_SCHEDULE` | `data/exam_schedule.js` | ترتيب المواد تلقائياً حسب الأقرب + تدرج الألوان والانتهاء |

---

## 2. العمليات الأربع بدون تعديل كود المحرك (`app.js` / `analytics.js` / `owner_dashboard.js`)

### أولاً: إضافة مادة جديدة (Create)
1. أضف كائناً جديداً في مصفوفة `window.SUBJECT_REGISTRY` داخل `data/subjects_config.js` وحدّد الخصائص المطلوبة:
   - `id`, `badge`, `titleEn`, `titleAr`, `storageKey`
   - `hasSummary`, `hasProblems`, `hasPdfs`, `hasSheet`, `hasMidterm`, `hasHub`
   - مصفوفات التحميل الكسول: `scripts`, `sheetScripts`, `midtermScripts`
   - خصائص التخصيص الاختيارية (بدل أي `if` في الكود): `pdfCountTagAr`, `summaryTabLabelAr`, `summaryBadgeAr`, `sheetBtnAr`, `sheetShortLabelAr`
2. أنشئ ملفات المحاضرات في `data/` باستخدام `window.registerLecture('<id>', { ... })` — **لا تضفها في `index.html`** لأنها تُحمَّل تلقائياً عند الطلب فقط!
3. أضف ملفات PDF في `pdfs/<id>/` وسجّلها في `data/lecture_pdfs.js` (واختيارياً الريكوردات في `data/lecture_recordings.js` وموعد الامتحان في `data/exam_schedule.js`).
4. **لوحة التحليلات (`analytics.js`) ولوحة المالك (`owner_dashboard.js`) وقائمة إرسال الإشعارات تتحدث تلقائياً!**

### ثانياً: إضافة أو تعديل محاضرة / شيت / ميدتيرم (Update)
- **محاضرة جديدة**: أنشئ `data/<id>_lecN.js` يستدعي `window.registerLecture('<id>', {...})` وأضف مساره داخل `scripts` في `data/subjects_config.js` وحدّث `stats`.
- **شيت محلول جديد**: أنشئ `data/<id>_sheet.js` يستدعي `window.registerSheet('<id>', {...})`, وفعّل `hasSheet: true` مع `sheetScripts: ['data/<id>_sheet.js']` وأضف بطاقة `mode: 'sheet'` في `hub.cards`.
- **امتحان ميدتيرم جديد**: أنشئ `data/<id>_midterm.js` يستدعي `window.registerMidterm('<id>', {...})`, وفعّل `hasMidterm: true` مع `midtermScripts: ['data/<id>_midterm.js']` وأضف بطاقة `mode: 'midterm'` في `hub.cards`.

### ثالثاً: حذف مادة أو محاضرة أو شيت بأمان (Delete)
1. احذف الكائن (أو السطر من `scripts` / `sheetScripts` / `midtermScripts` / `hub.cards`) من `data/subjects_config.js`.
2. احذف المدخلات المقابلة لها من `data/lecture_pdfs.js` و `data/lecture_recordings.js` و `data/exam_schedule.js`.
3. احذف الملفات الفعلية من `data/` و `pdfs/` و `audio/`.
4. شغّل أداة الفحص للتأكد من عدم ترك أي ملف يتيم أو مرجع مكسور:
   ```bash
   python3 scripts/site_manager.py check
   ```

---

## 3. أداة الفحص والنشر السريع (`scripts/site_manager.py`)

قبل كل نشر على GitHub Pages استخدم الأمرين التاليين لضمان **صفر أكواد ميتة** و **تطابق رقم الإصدار في كل الملفات**:

```bash
# 1) رفع رقم الإصدار تلقائياً في version.json و subjects_config.js و index.html دفعة واحدة
python3 scripts/site_manager.py bump 20261231-25

# 2) فحص سلامة المعمارية والروابط والملفات اليتيمة وأقواس CSS وعدم وجود أكواد ثابتة
python3 scripts/site_manager.py check

# 3) عرض جرد سريع لجميع المواد والأوضاع المسجلة
python3 scripts/site_manager.py list
```
