# todo list

## tests

- test add task to object tasks
    code: 
    ``` js
    let foo = new TodoList();
    let bar = new Task("a", "b", "c", 0);;
    foo.addTask(bar);
    console.log(foo.tasks[bar.id]);
    ```
    expected result:  `new object Task w/ id:1`