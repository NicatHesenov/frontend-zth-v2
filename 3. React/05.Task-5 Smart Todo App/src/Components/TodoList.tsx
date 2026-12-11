import type { TodoItemData } from "@/types/todo";
import { Stack } from "@chakra-ui/react";
import TodoItem from "./TodoItem";
import EmptyText from "./EmptyText";

interface TodoListProps {
  todos: TodoItemData[];
  onEdit: (todo: TodoItemData) => void;
  onDelete: (id: number) => void;
}

function TodoList({ todos, onEdit, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <EmptyText />;
  }
  return (
    <Stack gap="3" w="full">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  );
}

export default TodoList;
