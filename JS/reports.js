const toggleTableBtn = document.getElementById("toggleTableBtn");
const highlightDataBtn = document.getElementById("highlightDataBtn");
const reportsTable = document.getElementById("reportsTable");
const reportsMessage = document.getElementById("reportsMessage");
const systemStatusText = document.getElementById("systemStatusText");
const reportCards = document.querySelectorAll(".report-card");

toggleTableBtn.addEventListener("click", function () {
  if (reportsTable.style.display === "none") {
    reportsTable.style.display = "table";
    reportsMessage.textContent = "טבלת הסיכום מוצגת כעת.";
    systemStatusText.textContent = "תצוגת הנתונים במצב רגיל.";
  } else {
    reportsTable.style.display = "none";
    reportsMessage.textContent = "טבלת הסיכום הוסתרה.";
    systemStatusText.textContent = "הטבלה כרגע מוסתרת.";
  }
});

highlightDataBtn.addEventListener("click", function () {
  reportCards.forEach(function (card) {
    card.classList.toggle("report-card-highlight");
  });

  const firstCard = reportCards[0];

  if (firstCard.classList.contains("report-card-highlight")) {
    reportsMessage.textContent = "המדדים המרכזיים הודגשו.";
    systemStatusText.textContent = "תצוגת הנתונים במצב מודגש.";
  } else {
    reportsMessage.textContent = "ההדגשה הוסרה.";
    systemStatusText.textContent = "תצוגת הנתונים במצב רגיל.";
  }
});