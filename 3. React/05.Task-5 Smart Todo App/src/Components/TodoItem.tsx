import type { TodoItemData } from "@/types/todo";
import { Box, Flex, Text } from "@chakra-ui/react";
import { LuPen } from "react-icons/lu";
import { RiDeleteBinLine } from "react-icons/ri";
interface TodoİtemProps {
  todo: TodoItemData;
  onEdit: (todo: TodoItemData) => void;
  onDelete: (id: number) => void;
}
function TodoItem({ todo, onEdit, onDelete }: TodoİtemProps) {
  return (
    <Flex
      w="full"
      align="center"
      justify="space-between"
      px="4"
      py="3"
      borderWidth="1px"
      borderRadius="md"
      boxShadow="sm"
      _hover={{ bg: "gray.50" }}
    >
      <Text flex="1" mr="3" wordBreak="break-word">
        {todo.text}
      </Text>
      <Flex align="center" gap="3">
        <Box
          as="button"
          //   type="button"
          cursor="pointer"
          color="blue.600"
          _hover={{ color: "blue.800" }}
          onClick={() => onEdit(todo)}
          aria-label="Edit todo"
        >
          <LuPen />
        </Box>

        <Box
          as="button"
          //   type="button"
          cursor="pointer"
          color="red.500"
          _hover={{ color: "red.700" }}
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
        >
          <RiDeleteBinLine />
        </Box>
      </Flex>
    </Flex>
  );
}

export default TodoItem;
