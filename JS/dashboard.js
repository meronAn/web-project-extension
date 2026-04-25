const taskButtons = document.querySelectorAll(".task-btn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const statusMessage = document.getElementById("statusMessage");
const overallStatus = document.getElementById("overallStatus");
const highlightAlertsBtn = document.getElementById("highlightAlertsBtn");
const dashboardAlerts = document.getElementById("dashboardAlerts");

let completedTasks = 0;
const totalTasks = taskButtons.length;

function updateProgress() {
  const percent = Math.round((completedTasks / totalTasks) * 100);
  progressFill.style.width = percent + "%";
  progressText.textContent = percent + "%";

  statusMessage.textContent = "הושלמו " + completedTasks + " מתוך " + totalTasks + " משימות.";

  if (percent === 100) {
    overallStatus.textContent = "כל המשימות הושלמו בהצלחה.";
    statusMessage.textContent = "כל המשימות הושלמו בהצלחה.";
  } else if (percent >= 50) {
    overallStatus.textContent = "יש התקדמות טובה בתהליך הליווי.";
  } else {
    overallStatus.textContent = "תהליך הליווי נמצא במעקב פעיל.";
  }
}

taskButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const taskItem = this.parentElement;

    if (!taskItem.classList.contains("task-completed")) {
      taskItem.classList.add("task-completed");
      this.textContent = "הושלם";
      this.disabled = true;
      completedTasks++;
      updateProgress();
    }
  });
});

highlightAlertsBtn.addEventListener("click", function() {
  dashboardAlerts.classList.toggle("alerts-highlight");

  if (dashboardAlerts.classList.contains("alerts-highlight")) {
    statusMessage.textContent = "ההתראות הודגשו לצורך מעקב מהיר.";
  } else {
    statusMessage.textContent = "ההדגשה הוסרה.";
  }
});