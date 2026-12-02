import { createFileRoute } from '@tanstack/react-router';
import {
  Badge,
  Box,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { IconMail, IconMapPin, IconPhone } from '@tabler/icons-react';
import { SITE_CONFIG } from '../config/site';

export const Route = createFileRoute('/contact')({
  component: ContactPage,
});

function ContactPage() {
  return (
    <Box py={60}>
      <Container size="xl">
        <Stack align="center" ta="center" gap="xs" mb={50} maw={720} mx="auto">
          <Badge variant="outline" color="japaneseRed" size="sm">
            GET IN TOUCH
          </Badge>
          <Title order={1} c="deepNavy.8">
            Contact & Consultation
          </Title>
          <Text size="lg" c="gray.7">
            Have questions about candidate placements, corporate hiring, or Japanese language training? Reach out to our specialized advisory team.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" maw={720} mx="auto">
          {SITE_CONFIG.locations.map((loc) => (
            <Card key={loc.city} withBorder padding="lg" radius="md">
              <Group gap="xs" mb="xs">
                <ThemeIcon color="japaneseRed" size={28} radius="md">
                  <IconMapPin size={16} />
                </ThemeIcon>
                <Text fw={700} size="sm" c="deepNavy.8">
                  {loc.city}, {loc.country}
                </Text>
              </Group>
              <Text size="xs" c="gray.7">
                {loc.address}
              </Text>
            </Card>
          ))}

          <Card withBorder padding="lg" radius="md">
            <Stack gap="xs">
              <Group gap="xs">
                <ThemeIcon color="deepNavy" size={28} radius="md">
                  <IconMail size={16} />
                </ThemeIcon>
                <Text size="sm" fw={600} c="deepNavy.8">
                  {SITE_CONFIG.contactEmail}
                </Text>
              </Group>
              <Group gap="xs">
                <ThemeIcon color="deepNavy" size={28} radius="md">
                  <IconPhone size={16} />
                </ThemeIcon>
                <Text size="sm" fw={600} c="deepNavy.8">
                  {SITE_CONFIG.contactPhone}
                </Text>
              </Group>
            </Stack>
          </Card>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
