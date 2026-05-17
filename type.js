"use strict";
class TodoList {
    todolist = [];
    addTodo(id, task, dueDate) {
        const newTodo = {
            id: this.todolist.length + 1,
            task,
            completed: false,
            dueDate
        };
        this.todolist.push(newTodo);
        console.log(`Added No ${id}: ${task}`);
    }
    removeTodo(id) {
        this.todolist = this.todolist.filter((todo) => todo.id !== id);
        console.log(`Removed id: ${id}`);
        console.log("Updated Todo List:");
        console.log(this.todolist);
    }
    completeTodo(id) {
        const todo = this.todolist.find((todo) => todo.id === id);
        if (todo) {
            todo.completed = true;
            console.log(`Todo ${id} marked as completed`);
        }
        else {
            console.log(`Todo with id ${id} not found`);
        }
    }
    filterCompletedTodos(completed) {
        return this.todolist.filter((todo) => todo.completed === completed);
    }
    clearCompletedTodos() {
        this.todolist = this.todolist.filter((todo) => !todo.completed);
        console.log("Completed todos cleared");
    }
    updateTodoTask(id, newTask) {
        const todo = this.todolist.find((todo) => todo.id === id);
        if (todo) {
            todo.task = newTask;
            console.log(`Todo ${id} updated to: ${newTask}`);
        }
        else {
            console.log(`Todo with id ${id} not found`);
        }
    }
    listTodos() {
        // console.log(this.todolist);
        return this.todolist;
    }
}
const todo = new TodoList();
todo.addTodo(1, "Learn Web Development", new Date("2026-05-20"));
todo.addTodo(2, "Build A pop-up Quiz", new Date("2026-05-25"));
todo.addTodo(3, "Play With The Kids", new Date("2026-05-21"));
todo.addTodo(4, "Go On A Conference Meeting", new Date("2026-03-25"));
todo.completeTodo(2);
todo.listTodos();
todo.removeTodo(4);
todo.listTodos();
console.log("Completed Todos:");
console.log(todo.filterCompletedTodos(true));
console.log("Incomplete Todos:");
console.log(todo.filterCompletedTodos(false));
todo.updateTodoTask(1, "Learn Advanced Web Development Classes");
console.log("Updated Todo List:");
console.log(todo.listTodos());
todo.clearCompletedTodos();
console.log("Todo List After Clearing Completed Todos:");
console.log(todo.listTodos());
