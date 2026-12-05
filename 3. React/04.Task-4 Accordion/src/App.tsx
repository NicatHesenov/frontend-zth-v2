import { Flex, Heading, Text } from "@chakra-ui/react";
import "./App.css";
import { useState } from "react";
interface accordionType {
  id: number;
  title: string;
  content: string;
}
const accordionData: accordionType[] = [
  {
    id: 1,
    title: "Header 1",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis ea rerum, magnam nesciunt incidunt, dignissimos ad laudantium quas consectetur sed quos, quis corrupti itaque! Laborum repudiandae quidem ad sed quis.",
  },
  {
    id: 2,
    title: "Header 2",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis ea rerum, magnam nesciunt incidunt, dignissimos ad laudantium quas consectetur sed quos, quis corrupti itaque! Laborum repudiandae quidem ad sed quis.",
  },
  {
    id: 3,
    title: "Header 3",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis ea rerum, magnam nesciunt incidunt, dignissimos ad laudantium quas consectetur sed quos, quis corrupti itaque! Laborum repudiandae quidem ad sed quis.",
  },
];
function App() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [headerTitle, setHeaderTitle] = useState<string>("Mövzu seçin");
  const handleToggle = (item: accordionType) => {
    if (activeId === item.id) {
      setActiveId(null);
      setHeaderTitle("Seçin...");
    } else {
      setActiveId(item.id);
      setHeaderTitle(item.title);
    }
  };
  return (
    <Flex
      alignItems="center"
      justifyContent="center"
      gap="30px"
      flexDirection="column"
    >
      <Heading as="h2">{headerTitle}</Heading>
      <Flex gap="30px" justifyContent="center">
        {accordionData.map((item) => (
          <Flex
            flexDirection="column"
            onClick={() => handleToggle(item)}
            key={item.id}
          >
            <Heading>{item.title}</Heading>
            {activeId === item.id && <Text w="200px">{item.content}</Text>}
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default App;
