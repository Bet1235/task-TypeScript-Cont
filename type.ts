interface ITodoItem {
  id: number;
  task: string;
  completed: boolean;
}

interface IFullTodoItem extends ITodoItem {
  dueDate: Date;
}

class TodoList {
  private todolist: IFullTodoItem[] = [];

  addTodo(task: string, dueDate: Date): void {
    const newTodo: IFullTodoItem = {
      id: this.todolist.length + 1,
      task,
      completed: false,
      dueDate
    };

    this.todolist.push(newTodo);

    console.log(`Added: ${task}`);
  }

  listTodos(): IFullTodoItem[]{
    // console.log(this.todolist);
    return this.todolist;
  }

}

const todo = new TodoList();

todo.addTodo("Learn TypeScript", new Date("2026-05-20"));
todo.addTodo("Build Todo App", new Date("2026-05-25"));

todo.listTodos();