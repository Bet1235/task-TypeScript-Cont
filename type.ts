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

  addTodo(id:number, task: string, dueDate: Date): void {
    const newTodo: IFullTodoItem = {
      id: this.todolist.length + 1,
      task,
      completed: false,
      dueDate
    };

    this.todolist.push(newTodo);

    console.log(`Added No ${id}: ${task}`);
  }

  removeTodo(id: number): void {
    this.todolist = this.todolist.filter(
      (todo) => todo.id !== id
    );

    console.log(`Removed id: ${id}`);
    console.log("Updated Todo List:");
    console.log(this.todolist);
  }

  completeTodo(id: number): void {
    const todo = this.todolist.find(
      (todo) => todo.id === id
    );

    if (todo) {
      todo.completed = true;

      console.log(
        `Todo ${id} marked as completed`
      );
    } else {
      console.log(
        `Todo with id ${id} not found`
      );
    }
  }

  filterCompletedTodos(
    completed: boolean
  ): IFullTodoItem[] {
    return this.todolist.filter(
      (todo) => todo.completed === completed
    );
  }

  clearCompletedTodos(): void {
    this.todolist = this.todolist.filter(
      (todo) => !todo.completed
    );

    console.log(
      "Completed todos cleared"
    );
  }

  updateTodoTask(
    id: number,
    newTask: string
  ): void {
    const todo = this.todolist.find(
      (todo) => todo.id === id
    );

    if (todo) {
      todo.task = newTask;

      console.log(
        `Todo ${id} updated to: ${newTask}`
      );
    } else {
      console.log(
        `Todo with id ${id} not found`
      );
    }
  }


  listTodos(): IFullTodoItem[]{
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
console.log(
  todo.filterCompletedTodos(true)
);

console.log("Incomplete Todos:");
console.log(
  todo.filterCompletedTodos(false)
);

todo.updateTodoTask(
  1,
 "Learn Advanced Web Development Classes"
);

console.log("Updated Todo List:");
console.log(todo.listTodos());

todo.clearCompletedTodos();

console.log(
  "Todo List After Clearing Completed Todos:"
);

console.log(todo.listTodos());