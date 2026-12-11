import type { TodoItemData } from "@/types/todo";
import { Button, HStack, Input } from "@chakra-ui/react";
import { useState, type FormEvent } from "react";
import { MdTaskAlt } from "react-icons/md";
interface TodoFormProps {
  onAdd: (text: string) => void;
  editingTodo: TodoItemData | null;
  onUpdate: (id: number, newText: string) => void;
  onCancelEdit: () => void;
}
function TodoForm({
  onAdd,
  editingTodo,
  onUpdate,
  onCancelEdit,
}: TodoFormProps) {
  const [value, setValue] = useState<string>(editingTodo?.text ?? "");

  const handleValue = (e: FormEvent) => {
    e.preventDefault();
    const valueInp = value.trim();
    if (!valueInp) return;
    if (editingTodo) {
      onUpdate(editingTodo.id, valueInp);
    } else {
      onAdd(valueInp);
      setValue("");
    }
  };

  return (
    <HStack as="form" onSubmit={handleValue} w="full">
      <Input
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus={Boolean(editingTodo)}
      />
      {editingTodo ? (
        <>
          <Button type="submit" colorPalette="purple" cursor="pointer">
            <MdTaskAlt /> Update
          </Button>
          <Button
            type="button"
            variant="outline"
            colorPalette="gray"
            cursor="pointer"
            onClick={onCancelEdit}
          >
            Cancel
          </Button>
        </>
      ) : (
        <Button type="submit" colorPalette="purple" cursor="pointer">
          + Add
        </Button>
      )}
    </HStack>
  );
}

export default TodoForm;
