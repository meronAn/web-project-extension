/* =========================
   בחירת אלמנטים מה־DOM
========================= */

const toggleTableBtn = document.getElementById("toggleTableBtn");
const highlightDataBtn = document.getElementById("highlightDataBtn");
const reportsTable = document.getElementById("reportsTable");
const reportsMessage = document.getElementById("reportsMessage");
const systemStatusText = document.getElementById("systemStatusText");
const summaryText = document.getElementById("summaryText");
const statusFilter = document.getElementById("statusFilter");

const reportCards = document.querySelectorAll(".report-card");
const tableRows = reportsTable.querySelectorAll("tbody tr");


/* =========================
   משתני מצב
========================= */

let isTableVisible = true;
let isHighlightMode = false;


/* =========================
   אירוע: הצגה / הסתרה של הטבלה
========================= */

toggleTableBtn.addEventListener("click", function () {
  isTableVisible = !isTableVisible;

  reportsTable.classList.toggle("hidden-table", !isTableVisible);

  reportsMessage.textContent = isTableVisible
    ? "טבלת הסיכום מוצגת כעת."
    : "טבלת הסיכום הוסתרה.";

  systemStatusText.textContent = isTableVisible
    ? "תצוגת הנתונים במצב רגיל."
    : "הטבלה כרגע מוסתרת.";
});


/* =========================
   אירוע: הדגשת נתונים
========================= */

highlightDataBtn.addEventListener("click", function () {
  isHighlightMode = !isHighlightMode;

  reportCards.forEach(function (card) {
    card.classList.toggle("report-card-highlight", isHighlightMode);
  });

  tableRows.forEach(function (row) {
    const status = row.querySelector(".tag").textContent;

    if (isHighlightMode && (status === "שיפור" || status === "במעקב")) {
      row.classList.add("important-row");
    } else {
      row.classList.remove("important-row");
    }
  });

  reportsMessage.textContent = isHighlightMode
    ? "נתונים חשובים הודגשו לפי סטטוס."
    : "ההדגשה הוסרה.";

  systemStatusText.textContent = isHighlightMode
    ? "תצוגת הנתונים במצב מודגש."
    : "תצוגת הנתונים במצב רגיל.";
});


/* =========================
   אירוע: סינון לפי סטטוס
========================= */

statusFilter.addEventListener("change", function () {
  const selectedStatus = statusFilter.value;
  let visibleRows = 0;

  tableRows.forEach(function (row) {
    const status = row.querySelector(".tag").textContent;

    if (selectedStatus === "all" || status === selectedStatus) {
      row.classList.remove("hidden-row");
      visibleRows++;
    } else {
      row.classList.add("hidden-row");
    }
  });

  reportsMessage.textContent =
    selectedStatus === "all"
      ? "מוצגים כל החודשים."
      : "מוצגים רק חודשים בסטטוס: " + selectedStatus;

  systemStatusText.textContent = "מספר שורות מוצגות: " + visibleRows;

  calculateSummary();
});


/* =========================
   פונקציה: חישוב סיכום נתונים
========================= */

function calculateSummary() {
  let totalMeetings = 0;
  let totalTasks = 0;
  let totalRequests = 0;
  let visibleRows = 0;

  tableRows.forEach(function (row) {
    if (!row.classList.contains("hidden-row")) {
      const cells = row.querySelectorAll("td");

      totalMeetings += Number(cells[1].textContent);
      totalTasks += Number(cells[2].textContent);
      totalRequests += Number(cells[3].textContent);
      visibleRows++;
    }
  });

  if (visibleRows === 0) {
    summaryText.textContent = "אין נתונים להצגה.";
    return;
  }

  const avgMeetings = (totalMeetings / visibleRows).toFixed(1);

  summaryText.textContent =
    "סה״כ: " +
    totalMeetings +
    " פגישות, " +
    totalTasks +
    " משימות, " +
    totalRequests +
    " פניות. ממוצע פגישות לחודש: " +
    avgMeetings;
}


/* =========================
   הפעלה ראשונית
========================= */

calculateSummary();