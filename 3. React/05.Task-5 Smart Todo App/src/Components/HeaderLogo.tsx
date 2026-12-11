import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { LuClipboardList } from "react-icons/lu";

function HeaderLogo() {
  return (
    <Flex align="center" gap="3">
      <Box
        p="2.5"
        borderRadius="xl"
        bg="purple.600"
        color="white"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <LuClipboardList size={24} />
      </Box>

      <Box>
        <Heading size="xl" lineHeight="1.2">
          Task Flow
        </Heading>
        <Text fontSize="sm" color="gray.500">
          Manage your daily goals
        </Text>
      </Box>
    </Flex>
  );
}

export default HeaderLogo;
