const tasks = [
  "Wake up",
  "Brush teeth",
  "Pray",
  "Make coffee",
  "Read 20 pages",
  "Write journal",
  "Code 1 hour",
  "Exercise",
  "Plan tomorrow",
  "Sleep before 23:00"
];

const status = [
  true,   // Wake up
  true,   // Brush teeth
  true,   // Pray
  true,   // Make coffee
  false,   // Read
  false,  // Write journal
  true,   // Code
  true,   // Exercise
  false,  // Plan tomorrow
  false   // Sleep
];

let condition = "";

const printTaskList = () => {
    for(let i = 0; i < tasks.length ; i++ ){
        
        if(status[i]){
            condition = "complete";
        }else{
            condition = "pending";
        }
        console.log(`${tasks[i]} : ${condition} `)
    }

}

printTaskList ();
const getcompletionStats = () => {
  const done = status.filter(s => s).length;
  const percent = Math.round((done / tasks.length) * 100);
  console.log(`${done}/${tasks.length} tasks complete (${percent}%)`);
  return { done, percent };
};

const getUnfinishedTasks = () => {
  const unfinished = tasks.filter((_, i) => !status[i]);
  console.log("Unfinished tasks:", unfinished);
  return unfinished;
};

const getStreak = () => {
  let max = 0, streak = 0;
  status.forEach(s => s ? max = Math.max(++streak, max) : streak = 0);
  console.log("Longest completion streak:", max);
  return max;
};
printTaskList();
console.log("-----------------------------");
getcompletionStats();
getUnfinishedTasks();
getStreak();
