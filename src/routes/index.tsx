import { createFileRoute, Link } from '@tanstack/react-router';
import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  SimpleGrid,
  Card,
  ThemeIcon,
  Badge,
  Box,
  Tabs,
  List,
} from '@mantine/core';
import {
  IconArrowRight,
  IconLanguage,
  IconCertificate,
  IconShieldCheck,
  IconSchool,
  IconPhoto,
  IconCheck,
  IconClock,
  IconMapPin,
} from '@tabler/icons-react';
import { JapaneseMotif } from '../components/common/JapaneseMotif';
import { SITE_CONFIG } from '../config/site';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <Box>
      {/* 1. HERO SECTION */}
      <Box
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E8E2D9',
          paddingTop: 65,
          paddingBottom: 75,
        }}
      >
        <JapaneseMotif opacity={0.035} pattern="asanoha" />

        <Container size="xl" style={{ position: 'relative', zIndex: 1 }}>
          <Stack align="center" ta="center" gap="lg" maw={920} mx="auto">
            {/* Stamp Badge */}
            <Group gap="xs" justify="center">
              <Badge
                variant="filled"
                color="japaneseRed"
                size="md"
                radius="sm"
                style={{ letterSpacing: '1px', fontWeight: 800 }}
              >
                JLJ INSTITUTE • 日本語・就職
              </Badge>
              <Text size="xs" fw={700} c="deepNavy.8" style={{ letterSpacing: '0.5px' }}>
                JAPANESE LANGUAGE JOBS SERVICES
              </Text>
            </Group>

            {/* Headline */}
            <Title
              order={1}
              style={{
                fontSize: 'clamp(2.1rem, 4.8vw, 3.7rem)',
                fontWeight: 800,
                color: '#202C38',
                lineHeight: 1.18,
                letterSpacing: '-1px',
              }}
            >
              Master Japanese Language.{' '}
              <span style={{ color: '#B74736', display: 'inline-block' }}>
                Build Your Global Career.
              </span>
            </Title>

            {/* Subtext */}
            <Text size="lg" c="gray.7" maw={760} style={{ lineHeight: 1.6 }}>
              Comprehensive Japanese language training from <strong>JLPT N5 to N1</strong> and direct bilingual placements in Japanese MNCs.
            </Text>
          </Stack>

          {/* Key Metric Highlights */}
          <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="lg" mt={55} pt={28} style={{ borderTop: '1px solid #E8E2D9' }}>
            <Box ta="center">
              <Text fw={800} size="xl" c="deepNavy.8">
                N5 to N1
              </Text>
              <Text size="xs" c="dimmed">
                Complete Level-Based Batches
              </Text>
            </Box>
            <Box ta="center">
              <Text fw={800} size="xl" c="japaneseRed.6">
                Online & NCR
              </Text>
              <Text size="xs" c="dimmed">
                Classroom & Live Zoom Batches
              </Text>
            </Box>
            <Box ta="center">
              <Text fw={800} size="xl" c="japaneseRed.6">
                Placement Support
              </Text>
              <Text size="xs" c="dimmed">
                Direct Japanese Corporate Hiring
              </Text>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* 2. CORE SERVICES */}
      <Box py={75} className="bg-ivory-pattern">
        <Container size="xl">
          <Stack align="center" ta="center" gap="xs" mb={45}>
            <Badge variant="outline" color="japaneseRed" size="sm">
              COMPLETE JAPANESE ECOSYSTEM
            </Badge>
            <Title order={2} c="deepNavy.8">
              Everything You Need for a Career in Japan & Japanese MNCs
            </Title>
            <Text c="gray.7" maw={680} size="md">
              Build your Japanese language skills, prepare for the JLPT, and explore bilingual job opportunities.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
            {/* Pillar 1: Courses */}
            <Card padding="xl" radius="md" withBorder className="interactive-card">
              <ThemeIcon size={48} radius="md" color="japaneseRed" variant="light" mb="md">
                <IconSchool size={26} />
              </ThemeIcon>
              <Title order={3} c="deepNavy.8" mb="xs">
                Japanese Language Courses
              </Title>
              <Text size="sm" c="gray.7" mb="md">
                Structured level-based training (N5, N4, N3, N2, N1) with weekday and weekend batches, native speakers, and audio drills.
              </Text>
              <Link to="/courses" style={{ textDecoration: 'none' }}>
                <Button variant="subtle" color="japaneseRed" size="xs" rightSection={<IconArrowRight size={14} />}>
                  View All Batches & Syllabus
                </Button>
              </Link>
            </Card>

            {/* Pillar 2: JLPT */}
            <Card padding="xl" radius="md" withBorder className="interactive-card">
              <ThemeIcon size={48} radius="md" color="deepNavy" variant="light" mb="md">
                <IconCertificate size={26} />
              </ThemeIcon>
              <Title order={3} c="deepNavy.8" mb="xs">
                JLPT Preparation & Mock Tests
              </Title>
              <Text size="sm" c="gray.7" mb="md">
                Prepare for the July and December exam cycles with simulated mock tests, past paper workshops, and listening drills.
              </Text>
              <Link to="/jlpt" style={{ textDecoration: 'none' }}>
                <Button variant="subtle" color="deepNavy" size="xs" rightSection={<IconArrowRight size={14} />}>
                  JLPT Exam Guide
                </Button>
              </Link>
            </Card>

            {/* Pillar 3: Gallery */}
            <Card padding="xl" radius="md" withBorder className="interactive-card">
              <ThemeIcon size={48} radius="md" color="deepNavy" variant="light" mb="md">
                <IconPhoto size={26} />
              </ThemeIcon>
              <Title order={3} c="deepNavy.8" mb="xs">
                Institute Life & Cultural Gallery
              </Title>
              <Text size="sm" c="gray.7" mb="md">
                Explore photos of our classroom interactions, Yukata & origami workshops, calligraphy practice, and placement celebrations.
              </Text>
              <Link to="/gallery" style={{ textDecoration: 'none' }}>
                <Button variant="subtle" color="deepNavy" size="xs" rightSection={<IconArrowRight size={14} />}>
                  View Institute Gallery
                </Button>
              </Link>
            </Card>
          </SimpleGrid>
        </Container>
      </Box>

      {/* 3. CALL TO ACTION BANNER */}
      <Box
        py={65}
        style={{
          backgroundColor: '#202C38',
          color: '#FFF',
          borderTop: '4px solid #B74736',
        }}
      >
        <Container size="lg" ta="center">
          <Badge color="japaneseRed" size="md" mb="sm">
            ADMISSIONS OPEN FOR NEXT INTAKE
          </Badge>
          <Title order={2} c="#FFF" mb="sm">
            Ready to Start Your Japanese Journey?
          </Title>
          <Text c="gray.4" size="lg" maw={640} mx="auto" mb="xl">
            Whether you want to learn Japanese for career opportunities, prepare for the JLPT, or find a bilingual job, JLJ Institute is here to guide you.
          </Text>
          <Group justify="center" gap="md">
            <Link to="/courses" style={{ textDecoration: 'none' }}>
              <Button size="md" color="japaneseRed" rightSection={<IconArrowRight size={16} />}>
                Explore Courses
              </Button>
            </Link>
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <Button size="md" variant="outline" color="gray.3">
                Contact Our Team
              </Button>
            </Link>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}
