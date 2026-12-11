import { useState } from "react";
import type { TodoItemData } from "@/types/todo";
import TodoList from "../Components/TodoList";
import { Box, Stack } from "@chakra-ui/react";
import TodoForm from "../Components/TodoForm";
import ConfirmModal from "../Components/ConfirmModal";
import { toaster } from "../Components/ui/toaster";
import HeaderLogo from "../Components/HeaderLogo";

const initialTodos: TodoItemData[] = [];

function Home() {
  const [todos, setTodos] = useState<TodoItemData[]>(initialTodos);
  const [deletingTodo, setDeletingTodo] = useState<TodoItemData | null>(null);
  const [editingTodo, setEditingTodo] = useState<TodoItemData | null>(null);
  const handleAddTodo = (text: string) => {
    const newTodo: TodoItemData = {
      id: Date.now(),
      text,
    };
    setTodos((prev) => [...prev, newTodo]);
    toaster.create({
      title: "Task added successfully",
      type: "success",
    });
  };

  const handleDelete = (id: number) => {
    const targetTodo = todos.find((item) => item.id === id) || null;
    setDeletingTodo(targetTodo);
  };
  const handleConfirmDelete = () => {
    if (!deletingTodo) return;

    setTodos((prev) => prev.filter((item) => item.id !== deletingTodo.id));
    setDeletingTodo(null);
    setEditingTodo(null);
    toaster.create({
      title: "Task deleted",
      type: "error",
    });
  };
  const handleEdit = (todo: TodoItemData) => {
    setEditingTodo(todo);
  };
  const handleSaveEdit = (id: number, newText: string) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: newText } : item)),
    );
    setEditingTodo(null);
    toaster.create({
      title: "Task updated successfully",
      type: "success",
    });
  };
  const handleCancelEdit = () => {
    setEditingTodo(null);
  };
  return (
    <Box maxW="600px" mx="auto" py="8" px="4">
      <Stack gap="6" pb="4">
        <HeaderLogo />
        <TodoForm
          key={editingTodo ? editingTodo.id : "add"}
          onAdd={handleAddTodo}
          editingTodo={editingTodo}
          onUpdate={handleSaveEdit}
          onCancelEdit={handleCancelEdit}
        />
        <TodoList todos={todos} onEdit={handleEdit} onDelete={handleDelete} />
        <ConfirmModal
          isOpen={Boolean(deletingTodo)}
          onClose={() => setDeletingTodo(null)}
          onConfirm={handleConfirmDelete}
        />
      </Stack>
    </Box>
  );
}

export default Home;
