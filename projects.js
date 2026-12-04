// ============================================================
//  1) معلوماتك — غيّري رابط لينكدن هنا
// ============================================================
const PROFILE = {
  linkedin: "https://www.linkedin.com/in/razanalshammari6",
  email: "razanaljrwani@gmail.com",
  phone: "+966 54 348 6356",
  cv: "cv.pdf"
};

// ============================================================
//  2) الداشبوردات
//  img   : اسم الصورة (ارفعيها في GitHub بنفس الاسم)
//  embed : رابط Publish to web — اتركيه فاضي "" إذا الداشبورد صورة فقط (Excel / Tableau)
//  tool  : "Power BI" أو "Tableau" أو "Excel"
//  لإضافة داشبورد جديد: انسخي سطر كامل من { إلى }, والصقيه تحت آخر سطر من نفس النوع
// ============================================================
const PROJECTS = [
  // ---------- Power BI (تفاعلية) ----------
  { img: "pbi-pharmacy.jpg",  tool: "Power BI", en: "Pharmacy Quality KPIs",            ar: "مؤشرات الجودة في قسم الصيدلة",  embed: "https://app.powerbi.com/view?r=eyJrIjoiMjZjZjYzMDUtOTFkMS00NTUwLWI5ZWMtNjBhZDJhYWQ4MGNjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-complaints.jpg",  tool: "Power BI", en: "Complaints Analysis & Tracking",   ar: "تحليل ومتابعة الشكاوى",          embed: "https://app.powerbi.com/view?r=eyJrIjoiYjNhN2U2ZTAtZDRlYi00NWU0LTkwZmMtNTljMzYyZjAzYTU1IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-training.jpg",  tool: "Power BI", en: "Training & Development",           ar: "التدريب والتطوير",               embed: "https://app.powerbi.com/view?r=eyJrIjoiNGYwNDg2MDgtNTc2MS00ZWY0LWJhZDAtMzUxZjkxMjFlY2ZkIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-education.jpg",  tool: "Power BI", en: "Education Performance KPIs",       ar: "مؤشرات الأداء التعليمي",         embed: "https://app.powerbi.com/view?r=eyJrIjoiYTZkN2JlNDgtMDc2YS00MTkxLWI1YTktMWFhZjg3ZWQ4ZjhjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-tasks.jpg",  tool: "Power BI", en: "Task Tracking & Analysis",         ar: "تحليل ومتابعة المهام",           embed: "https://app.powerbi.com/view?r=eyJrIjoiNmYzM2U5MDctOWVkOC00M2M0LWJiM2MtOGU1YjBlZjBhZDhiIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-sales.jpg",  tool: "Power BI", en: "Sales Performance",                ar: "أداء المبيعات",                  embed: "https://app.powerbi.com/view?r=eyJrIjoiMjVjYjA0ZjgtMTA4Yy00YzIzLWJjM2QtMmI1MzE4ODAyNmVjIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-projects.jpg",  tool: "Power BI", en: "Project Management",               ar: "إدارة المشاريع",                 embed: "https://app.powerbi.com/view?r=eyJrIjoiNmIyMTNhMWQtNGIyMC00NzVmLTk0M2QtMzY3OWYwZTQ0MjI1IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-hr.jpg",  tool: "Power BI", en: "Human Resources",        ar: "الموارد البشرية",           embed: "https://app.powerbi.com/view?r=eyJrIjoiZDdmN2EyYjktZjRmMS00ODhhLTkwNmMtYWQ5MTA0YTU3NjM3IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-inventory.jpg", tool: "Power BI", en: "Inventory & Warehouse Management", ar: "إدارة المخزون والمستودعات", embed: "https://app.powerbi.com/view?r=eyJrIjoiYjMyZDA5ODMtNTVmNS00ZWQ4LTg5ODQtNTUwYWM4NjY0ZjZhIiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },
  { img: "pbi-customer-service.jpg", tool: "Power BI", en: "Customer Service Performance", ar: "أداء قسم خدمة العملاء", embed: "https://app.powerbi.com/view?r=eyJrIjoiYWNlYzAzZGQtNjAyZS00NzViLWI4NWEtY2U2ZDlkZTJhMWE5IiwidCI6IjNjMGEyNzljLTdiNjMtNDBjMi1iZDYyLTkyNzRiZTBmMTFlOSIsImMiOjl9" },

  // ---------- Tableau (صور) ----------
  { img: "tableau-marketing.jpg", tool: "Tableau", en: "Digital Marketing Dashboard",       ar: "لوحة التسويق الرقمي",            embed: "" },
  { img: "tableau-business.jpg", tool: "Tableau", en: "Business Performance Analysis",     ar: "تحليل أداء الأعمال",             embed: "" },

  // ---------- Excel (صور) ----------
  { img: "excel-budget.jpg", tool: "Excel", en: "Budget & Expenses",                   ar: "الميزانية والمصروفات",           embed: "" },
  { img: "excel-complaints.jpg", tool: "Excel", en: "Hospital Complaints Monitoring",      ar: "تحليل ومراقبة شكاوى المستشفى",   embed: "" },
  { img: "excel-er.jpg", tool: "Excel", en: "ER Patient Experience",               ar: "تحليل تجربة المرضى في قسم الطوارئ", embed: "" },
  { img: "excel-safety.jpg", tool: "Excel", en: "Safety & Security Dashboard",         ar: "لوحة السلامة والأمن",            embed: "" },
];
