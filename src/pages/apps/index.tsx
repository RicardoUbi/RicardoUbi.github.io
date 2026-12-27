import { Title, Text, Stack, Group, Divider, SimpleGrid, Paper, Box, Anchor } from '@mantine/core';
import { IconArrowUpRight } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { APPS } from '../../constants/apps-data';
import type { AppObject } from '../../types/app';

export default function AppsPage() {
    const { appId } = useParams();

    if (!appId) {
        return <AppsCatalog />;
    }

    const appData = APPS.find((a) => a.id === appId);

    if (!appData?.index) {
        return <Text>App não encontrado.</Text>;
    }

    return <>{appData.index}</>;
}

function AppsCatalog() {
    const { t } = useTranslation();

    return (
        <Stack gap="xl">
            <Stack gap="xs">
                <Title order={2} c="winterBlack.9" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {t('apps-page.title')}
                </Title>
                <Divider size="xs" color="winterBlack.4" w={60} />
            </Stack>

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
                {APPS.map((app) => (
                    <AppCard key={app.id} app={app} />
                ))}
            </SimpleGrid>
        </Stack>
    );
}

function AppCard({ app }: { app: AppObject }) {
    const { t } = useTranslation();

    const card = (
        <Paper
            p="xl"
            radius="8px"
            withBorder
            style={{
                backgroundColor: 'var(--mantine-color-white)',
                borderColor: 'var(--mantine-color-winterBlack-1)',
                height: '100%',
                transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
            }}
        >
            <Stack justify="space-between" h="100%" gap="xs">
                <Box>
                    <Group justify="space-between" mb="xl">
                        <Text size="xs" c="winterBlack.3" ff="monospace" lts="0.1em">
                            {app.date}
                        </Text>
                        <Text size="0.7rem" fw={900} tt="uppercase" lts="0.3em" c="winterBlack.2">
                            {app.category}
                        </Text>
                    </Group>

                    <Title order={3} fw={400} fz="1.6rem" c="winterBlack.9" style={{ lineHeight: 1.1 }}>
                        {t(`apps-data.${app.id}.title`)}
                    </Title>
                </Box>

                <Box>
                    <Divider size="1px" color="winterBlack.9" w={30} mb="sm" />
                    <Text size="md" fw={400} c="winterBlack.5" style={{ lineHeight: 1.6 }}>
                        {t(`apps-data.${app.id}.description`)}
                    </Text>
                    <Group gap={4} mt="md" opacity={0.5}>
                        <Text size="xs" fw={700} tt="uppercase" lts="0.1em" c="winterBlack.9">
                            {t('apps-page.open')}
                        </Text>
                        <IconArrowUpRight size={14} stroke={1.5} />
                    </Group>
                </Box>
            </Stack>
        </Paper>
    );

    if (app.external) {
        return (
            <Anchor href={app.href} underline="never" c="inherit" style={{ display: 'block', height: '100%' }}>
                {card}
            </Anchor>
        );
    }

    return (
        <Anchor component={Link} to={app.href} underline="never" c="inherit" style={{ display: 'block', height: '100%' }}>
            {card}
        </Anchor>
    );
}
