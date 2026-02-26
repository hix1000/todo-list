# Todo List

A scheduling program.

## Description

A program that allows a user to input tasks along with associated assignee, due date, and priority, as well as to check off tasks.

## Setup and Installation

Copy the link in the Clone menu of the Code dropdown, run `git clone` with the link.
Then, open a live server, or click [here](https://hix1000.github.io/todo-list/).

## Tests

- test add task to object foo
    code: 
    ``` js
    let foo = new TodoList();
    let bar = new Task("a", "b", "c", 0);
    foo.addTask(bar);
    console.log(foo.tasks[bar.id]);
    ```
    expected result:  `object Task`

- test delete task from object foo
    code:
    ``` js
    let foo = new TodoList();
    let bar = new Task("a", "b", "c", 0);
    foo.addTask(bar);
    foo.deleteTask(bar.id);
    console.log(foo.tasks);
    ```
    expected result: `{}`

- test get task from object foo
    code:
    ``` js
    let foo = new TodoList();
    let bar = new Task("a", "b", "c", 0);
    foo.addTask(bar);
    console.log(foo.getTask(bar.id));
    ```
    expected result: `object Task`

- test get all tasks from object foo
    code:
    ``` js
    let foo = new TodoList();
    let a = new Task("a", "b", "c", 0);
    let b = new Task("d", "e", "f", 1);
    foo.addTask(a);
    foo.addTask(b);
    console.log(foo.getAllTasks());
    ```
    expected result: `(2) [Task, Task]`

- test assign id to task within foo
    code:
    ``` js
    let foo = new TodoList();
    let bar = new Task("a", "b", "c", 0);
    bar.id = foo.assignId();
    console.log(bar.id);
    ```
    expected result: `1`

- test get task name from task obj
    code:
    ``` js
    let foo = new Task("a", "b", "c", 0);
    console.log(foo.getTaskName());
    ```
    expected result: `a`

- test get assignee from task obj
    code:
    ``` js
    let foo = new Task("a", "b", "c", 0);
    console.log(foo.getAssignee());
    ```
    expected result: `b`

- test get due date from task obj
    code:
    ``` js
    let foo = new Task("a", "b", "c", 0);
    console.log(foo.getDueDate());
    ```
    expected result: `c`

- test get priority from task obj
    code:
    ``` js
    // priority of 0 == low priority
    let foo = new Task("a", "b", "c", 0);
    console.log(foo.getPriority());
    ```
    expected result: `Low priority`

- test if task is checked and toggle
    code:
    ``` js
    let foo = new Task("a", "b", "c", 0);
    console.log(foo.isChecked());
    foo.toggleChecked();
    console.log(foo.isChecked());
    foo.toggleChecked();
    console.log(foo.isChecked());
    ```
    expected results: `false`, `true`, `false`

## Authors

Mason Alex 

## License

This program is licensed under the GPL License.
Reference [LICENSE.md](./LICENSE.md) for more details.