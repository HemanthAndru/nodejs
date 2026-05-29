const fs = require('fs');
const filePath = "./todojs/tasks.json";

const loadTasks = () => {
  try {
     
    dataBuffer = fs.readFileSync(filePath);
    const dataJson = dataBuffer.toString();
    return JSON.parse(dataJson);
  } catch (error) {
     return [];
  }
}

const saveTasks = (tasks) =>{
  const dataJson = JSON.stringify(tasks);
  fs.writeFileSync(filePath,dataJson);
}

const addTask = (task) => {
   const tasks = loadTasks();
   tasks.push({task});
   saveTasks(tasks);
   console.log('added task')
}
const listTask = () => {
   const tasks = loadTasks();
   tasks.forEach(element => {
    console.log(element.task);
   });
}

const removeTask = (taskNumber) => {

   const tasks = loadTasks();
   if(tasks.length){
   tasks.splice(taskNumber,1);
   saveTasks(tasks);
   console.log('removed the tasks');
   }
   else{
    console.log('No Tasks to remove...!');
   }
}

const command = process.argv[2];
const argument = process.argv[3];

if(command == 'add'){
  addTask(argument);
}
else if(command == 'list'){
  listTask(argument);
}
else if(command == 'remove'){
  removeTask();
}
else{
  console.log("command not found !");
}