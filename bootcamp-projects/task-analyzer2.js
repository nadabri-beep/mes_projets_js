const tasksData = [
  { task: "Wake up", status: true },
  { task: "Brush teeth", status: true },
  { task: "Pray", status: true },
  { task: "Make coffee", status: true },
  { task: "Read 20 pages", status: false },
  { task: "Write journal", status: false },
  { task: "Code 1 hour", status: true },
  { task: "Exercise", status: true },
  { task: "Plan tomorrow", status: false },
  { task: "Sleep before 23:00", status: false }
];

function printTaskList() {
  const listElement = document.getElementById("taskList");
  listElement.innerHTML = "";
  tasksData.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.status ? "✔" : "✖"} ${t.task}`;
    li.style.color = t.status ? "green" : "red";
    listElement.appendChild(li);
  });
}

function getCompletionStats() {
  const completed = tasksData.filter(t => t.status).length;
  const percent = Math.round((completed / tasksData.length) * 100);
  document.getElementById("summary").textContent = `${completed}/${tasksData.length} tasks complete (${percent}%)`;
  document.getElementById("progress").style.width = percent + "%";
  return { completed, percent };
}

function getUnfinishedTasks() {
  return tasksData.filter(t => !t.status).map(t => t.task);
}

function getStreak() {
  let max = 0, current = 0;
  for (let i = 0; i < tasksData.length; i++) {
    if (tasksData[i].status) {
      current++;
      max = Math.max(max, current);
    } else {
      current = 0;
    }
  }
  return max;
}

function runAll() {
  printTaskList();
  getCompletionStats();

  const unfinished = getUnfinishedTasks();
  document.getElementById("unfinished").textContent = `Unfinished tasks: [ ${unfinished.join(", ")} ]`;

  const streak = getStreak();
  document.getElementById("streak").textContent = `Longest completion streak: ${streak}`;
}

runAll();