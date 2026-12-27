import { Container, Stack } from "@mantine/core";
import { useState } from "react";

export default function TruthTableIndex() {
    const [resultView] = useState(false);

    return (
        <Container>
            <Stack>
                <ArgsCard />
                {resultView &&
                    <ResultsCard />
                }
            </Stack>
        </Container>
    )
}

// Recebe os argumentos, formata e envia para o processamento.
function ArgsCard() {
    return (<div></div>)
}

// Recebe os argumentos formatados, processa o resultado e envia 
// para o card de apresentação de resultados.
// TODO: implementar ProcessArgs().

// Recebe os resultados e apresenta na tela.
function ResultsCard() {
    return (<div></div>)
}