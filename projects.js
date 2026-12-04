// ============================================================
//  1) معلوماتك — غيّري رابط لينكدن هنا
// ============================================================
const PROFILE = {
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE",
  email: "razanaljrwani@gmail.com",
  phone: "+966 54 348 6356",
  cv: "cv.pdf"            // ارفعي سيرتك باسم cv.pdf بدل الموجود
};

// ============================================================
//  2) الداشبوردات — لكل داشبورد: اسم بالإنجليزي + اسم بالعربي + الأداة + الرابط
//  لإضافة داشبورد جديد: انسخي سطر كامل من { إلى }, والصقيه تحت آخر سطر
//  tool: "Power BI" أو "Tableau" أو "Excel"
//  img : صورة الغلاف — ارفعي صورة الداشبورد بنفس الاسم (مثل 1.jpg) في GitHub
// ============================================================
const PROJECTS = [
  { img: "1.jpg", en: "Pharmacy Quality KPIs", ar: "مؤشرات الجودة في قسم الصيدلة", sector_en: "Healthcare", sector_ar: "الصحة", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiMjZjZjYzMDUtOTFkMS00NTUwLWI5ZWMtNjBhZDJhYWQ4MGNjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "2.jpg", en: "Complaints Analysis & Tracking", ar: "تحليل ومتابعة الشكاوى", sector_en: "Customer Experience", sector_ar: "تجربة العملاء", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiYjNhN2U2ZTAtZDRlYi00NWU0LTkwZmMtNTljMzYyZjAzYTU1IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "3.jpg", en: "Training & Development", ar: "التدريب والتطوير", sector_en: "HR", sector_ar: "الموارد البشرية", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiNGYwNDg2MDgtNTc2MS00ZWY0LWJhZDAtMzUxZjkxMjFlY2ZkIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "4.jpg", en: "Education Performance KPIs", ar: "مؤشرات الأداء التعليمي", sector_en: "Education", sector_ar: "التعليم", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiYTZkN2JlNDgtMDc2YS00MTkxLWI1YTktMWFhZjg3ZWQ4ZjhjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "5.jpg", en: "Task Tracking & Analysis", ar: "تحليل ومتابعة المهام", sector_en: "Operations", sector_ar: "العمليات", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiNmYzM2U5MDctOWVkOC00M2M0LWJiM2MtOGU1YjBlZjBhZDhiIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "6.jpg", en: "Sales Performance", ar: "أداء المبيعات", sector_en: "Sales", sector_ar: "المبيعات", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiMjVjYjA0ZjgtMTA4Yy00YzIzLWJjM2QtMmI1MzE4ODAyNmVjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "7.jpg", en: "Inventory & Warehouse Management", ar: "إدارة المخزون والمستودعات", sector_en: "Supply Chain", sector_ar: "سلاسل الإمداد", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiNmIyMTNhMWQtNGIyMC00NzVmLTk0M2QtMzY3OWYwZTQ0MjI1IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "8.jpg", en: "Customer Service Performance", ar: "تحليل أداء خدمة العملاء", sector_en: "Customer Service", sector_ar: "خدمة العملاء", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiZDdmN2EyYjktZjRmMS00ODhhLTkwNmMtYWQ5MTA0YTU3NjM3IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "9.jpg", en: "Dashboard 9",  ar: "داشبورد 9",  tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiYjMyZDA5ODMtNTVmNS00ZWQ4LTg5ODQtNTUwYWM4NjY0ZjZhIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "10.jpg", en: "Dashboard 10", ar: "داشبورد 10", tool: "Power BI", embed: "https://app.powerbi.com/view?r=eyJrIjoiYWNlYzAzZGQtNjAyZS00NzViLWI4NWEtY2U2ZDlkZTJhMWE5IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
];
