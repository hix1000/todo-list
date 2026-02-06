//#region business logic

function TodoList() {
  this.tasks = {};
  this.currentId = 0;
}

TodoList.prototype.addTask = function(task) {
  task.id = this.assignId();
  this.tasks[task.id] = task;
};

TodoList.prototype.deleteTask = function(id) {
  delete this.tasks[id];
};

TodoList.prototype.getTask = function(id) {
  if (this.tasks[id] != undefined) {return this.tasks[id];}
  return false;
};

TodoList.prototype.getAllTasks = function() {
  return Object.values(this.tasks);
};

TodoList.prototype.assignId = function() {
  this.currentId += 1;
  return this.currentId;
};



function Task(taskName, assignee, dueDate, priority) {
  this.taskName = taskName;
  this.assignee = assignee;
  this.dueDate = dueDate;
  this.priority = priority;
  this.checked = false;
  this.id = null;
}

Task.prototype.getTaskName = function() {
  return this.taskName;
};

Task.prototype.getAssignee = function() {
  return this.assignee;
};

Task.prototype.getDueDate = function() {
  return this.dueDate;
};

Task.prototype.getPriority = function() {
  let out = ["Low priority", "Medium priority", "High priority"];
  return out[this.priority];
};

Task.prototype.isChecked = function() {
  return this.checked;
};

Task.prototype.toggleChecked = function() {
  this.checked = !this.checked;
};

//#endregion

//#region UI logic
function updateListDetails(todoList) {

  let taskList = document.querySelector("ul#taskList");
  let htmlForTaskInfo = "";
  todoList.getAllTasks().forEach(function(task) {
    if (task.isChecked()) {
      htmlForTaskInfo += "<li id=" + task.id + "><s>" + task.getTaskName() + " - " + task.getAssignee() + " - " + task.getDueDate() + " - " + task.getPriority() + "</s></li>";
    } else {
      htmlForTaskInfo += "<li id=" + task.id + ">" + task.getTaskName() + " - " + task.getAssignee() + " - " + task.getDueDate() + " - " + task.getPriority() + "</li>";
    };
  });

  taskList.innerHTML = htmlForTaskInfo;

  let taskSelect = document.querySelector("select#taskSelect");
  let taskRemove = document.querySelector("select#taskRemove");

  htmlForContactInfo = '<option value="" selected>Select a task</option>';
  todoList.getAllTasks().forEach(function(task) {
    htmlForContactInfo += "<option value=" + task.id + ">" + task.getTaskName() + "</option>";
  });

  taskSelect.innerHTML = htmlForContactInfo;
  taskRemove.innerHTML = htmlForContactInfo;

}

let todoList = new TodoList();

window.onload = function() {
  let form1 = document.querySelector("#taskForm");
  form1.onsubmit = function(event) {

    event.preventDefault();

    let taskName = document.querySelector("#taskName").value;
    let assignee = document.querySelector("#assignee").value;
    let dueDate = document.querySelector("#dueDate").value;
    let priority = document.querySelector("#priority").value;

    let newTask = new Task(taskName, assignee, dueDate, priority);

    todoList.addTask(newTask);
    form1.reset();
    updateListDetails(todoList);

  };

  let form2 = document.querySelector("#checkForm");
  form2.onsubmit = function(event) {

    event.preventDefault();

    let taskId = document.querySelector("#taskSelect").value;
    let task = todoList.getTask(taskId);
    task.toggleChecked();

    console.log(todoList.tasks);
    form2.reset();
    updateListDetails(todoList);
  };


  let form3 = document.querySelector("#removeForm");
  form3.onsubmit = function(event) {

    event.preventDefault();

    let taskId = document.querySelector("#taskRemove").value;
    todoList.deleteTask(taskId);

    console.log(todoList.tasks);
    form3.reset();
    updateListDetails(todoList);

  };
};
//#endregion