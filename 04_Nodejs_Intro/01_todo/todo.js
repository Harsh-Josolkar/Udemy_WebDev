const fs = require("fs")
const filePath = "./tasks.json";
const loadTask = () => {
    try{
        const dataBuffer = fs.readFileSync(filePath)
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
       }catch(error){
            return []
        }
}

const saveTask = (tasks) =>{
    const dataJSON = JSON.stringify(tasks)
    fs.writeFileSync(filePath, dataJSON)
}

function addTask(task){
    const tasks = loadTask()
    tasks.push({task});
    saveTask(tasks)
    console.log("task added Successfully", task);
    
}

function listTask(){
    const list = loadTask()
    list.forEach((task, index) => {
        console.log(`Task ${index + 1} => ${task.task}`);
        
    })
}

function removeTask(task){
    
    task--
    
    let list = loadTask()
    if(task<0 || task>list.length) console.log("invalid task No.");
    // console.log(task);
    
    list.splice(task, 1)
    saveTask(list)
}


const command = process.argv[2]
const argument = process.argv[3]

if(command === "add"){
    addTask(argument);
}else if(command === "list"){
    listTask();
}else if(command === "remove"){
    removeTask(parseInt(argument))
}