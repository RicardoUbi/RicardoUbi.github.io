import { Stack, Text, Title, Divider, Group, Button, Container } from "@mantine/core";
import { useState, type JSX } from "react";
import TruthTableIndex from "./truth-table";
import NaturalDeductionIndex from "./natural-deduction";

interface MethodLogic {
  title: string;
  description: string;
  aplication: JSX.Element;
}

export default function ComputationalLogicIndex() {

  const [selectedMethod, setSelectedMethod] = useState(0);

  const MethodData: MethodLogic[] = [
    {
      title: 'Tabela Verdade',
      description: 'Insira as premissas e a conclusão de um argumento em lógica proposicional. O app monta a tabela-verdade completa e diz se o argumento é válido, isto é, se não existe nenhuma linha em que todas as premissas sejam verdadeiras e a conclusão seja falsa.',
      aplication: <TruthTableIndex />
    },
    {
      title: 'Dedução Natural',
      description: '...',
      aplication: <NaturalDeductionIndex />
    }
  ]

  return (
    <Stack gap="xl" py="xl" mx="auto">
      <Group wrap="nowrap" gap='xl'>
        <Stack
          h={'18.75rem'}
          pt='xl'
          justify="flex-start"
          gap="md"
        >
          {MethodData.map((method: MethodLogic, index: number) => {
            return (
              <Button
                variant={selectedMethod == index ? "transparent" : "transparent"}
                bg={selectedMethod == index ? 'winterBlack.1' : 'transparent'}
                color="winterBlack.9"
                w={{ base: '100%', sm: 'auto' }}
                radius={'8px'}
                onClick={() => setSelectedMethod(index)}
              >
                {method.title}
              </Button>
            )
          })}
        </Stack>

        <Stack
          h={'18.75rem'}
        >
          <Stack gap="xs">
            <Text size="xs" ff="monospace" c="winterBlack.4" tt="uppercase" lts="0.1em">
              Lógica para computação
            </Text>
            <Title order={1} fz="2.5rem" c="winterBlack.9" fw={500}>
              {MethodData[selectedMethod].title}
            </Title>
            <Divider size="xs" color="winterBlack.1" />
          </Stack>

          <Stack gap="lg">
            <Text size="lg" fw={300} c="winterBlack.7" style={{ lineHeight: 1.8 }}>
              {MethodData[selectedMethod].description}
            </Text>
          </Stack>
        </Stack>
      </Group>

      <Container>
        {MethodData[selectedMethod].aplication}
      </Container>
    </Stack>
  );
}

