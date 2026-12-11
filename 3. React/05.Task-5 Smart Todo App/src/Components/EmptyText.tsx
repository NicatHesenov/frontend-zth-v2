import { EmptyState, VStack } from "@chakra-ui/react";
import { MdOutlineDataSaverOff } from "react-icons/md";

function EmptyText() {
  return (
    <EmptyState.Root>
      <EmptyState.Content>
        <EmptyState.Indicator>
          <MdOutlineDataSaverOff />
        </EmptyState.Indicator>
        <VStack textAlign="center">
          <EmptyState.Title>No tasks yet</EmptyState.Title>
          <EmptyState.Description>
            Add a task above to get started with your day{" "}
          </EmptyState.Description>
        </VStack>
      </EmptyState.Content>
    </EmptyState.Root>
  );
}

export default EmptyText;
