import {
  Heading,
  HStack,
  VStack,
  Text,
  Button,
  Icon,
  Flex,
} from "@chakra-ui/react";
import { IoIosClose } from "react-icons/io";
import { IoWarningOutline } from "react-icons/io5";
interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}
function ConfirmModal({ isOpen, onClose, onConfirm }: ConfirmModalProps) {
  if (!isOpen) return null;
  return (
    <Flex
      position="fixed"
      inset="0"
      bg="blackAlpha.600"
      zIndex="overlay"
      alignItems="center"
      justifyContent="center"
      p="4"
      onClick={onClose}
    >
      <HStack
        alignItems="flex-start"
        bg="white"
        borderRadius="md"
        boxShadow="lg"
        maxW="400px"
        p="5"
        w="full"
        onClick={(e) => e.stopPropagation()}
      >
        <Icon color="red" mt="1">
          <IoWarningOutline />
        </Icon>

        <VStack align="flex-start" flex="1">
          <Heading size="md">Delete Task?</Heading>
          <Text textAlign="left" color="gray.600" fontSize="sm">
            Are you sure you want to delete this task? This action cannot be
            undone
          </Text>
          <HStack gap="3" justify="flex-end" mt="4" w="full">
            <Button
              colorPalette="gray"
              variant="subtle"
              cursor="pointer"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button colorPalette="red" cursor="pointer" onClick={onConfirm}>
              Delete Task
            </Button>
          </HStack>
        </VStack>
        <Icon cursor="pointer" onClick={onClose} boxSize="5">
          <IoIosClose />
        </Icon>
      </HStack>
    </Flex>
  );
}

export default ConfirmModal;
