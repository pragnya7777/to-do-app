let taskInput=document.getElementById("taskInput");
let taskList=document.getElementById("taskList");
let addBtn=document.getElementById("addBtn");

window.onload=loadTasks;
addBtn.addEventListener("click",addTask);

let tasks=[];

function addTask(){
  const text=taskInput.value.trim();
  if(!text)return;
  const task={id:Date.now(),text:text,completed:false};
  tasks.push(task);
  renderTask(task);
  saveToLocalStorage();
  taskInput.value="";
}

function renderTask(task){
  const li=document.createElement("li");
  li.dataset.id=task.id;

  const span=document.createElement("span");
  span.textContent=task.text;
  span.style.textDecoration=task.completed?"line-through":"none";
  span.addEventListener("click",()=>toggleComplete(task.id,span));


  const editBtn=document.createElement("button");
  editBtn.textContent="Edit";
  editBtn.addEventListener("click",()=>editTask(task.id,span));

  const deleteBtn=document.createElement("button");
  deleteBtn.textContent="Delete";
  deleteBtn.addEventListener("click",()=>deleteTask(task.id,li));

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

}

function toggleComplete(id,span){
  const task=tasks.find(t=>t.id===id);
  task.completed=!task.completed;
  span.style.textDecoration=task.completed?"line-through":"none";
  saveToLocalStorage();
}

function editTask(id,span){
  const newText=prompt("Edit task: ",span.textContent);
  if(newText===null)return;
  const task=tasks.find(t=>t.id===id);
  task.text=newText.trim();
  span.textContent=task.text;
  saveToLocalStorage();

}

function deleteTask(id,li){
  tasks=tasks.filter(t=>t.id!==id);
  li.remove();
  saveToLocalStorage();
}

function saveToLocalStorage(){
  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){
  tasks=JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task=>renderTask(task));
}
