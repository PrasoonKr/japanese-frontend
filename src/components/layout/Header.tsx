import React from 'react';
import {
  Container,
  Group,
  Button,
  Box,
  Text,
} from '@mantine/core';
import { Link, useRouterState } from '@tanstack/react-router';
import { SITE_CONFIG } from '../../config/site';
import classes from './Header.module.css';

interface NavLinkItem {
  label: string;
  to: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'JLPT', to: '/jlpt' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export const Header: React.FC = () => {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <Box
      component="header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #E8E2D9',
      }}
    >
      <Container size="xl">
        <div className={classes.layout}>
          {/* Brand Logo: JLJ Institute / Japanese Language Jobs Services */}
          <Link to="/" className={classes.brand}>
            <Group gap="xs" wrap="nowrap">
              <Box
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#B74736',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: 22,
                  fontFamily: "'Noto Sans JP', sans-serif",
                  boxShadow: '0 2px 8px rgba(183, 71, 54, 0.25)',
                }}
              >
                {SITE_CONFIG.logoKanji}
              </Box>
              <Box>
                <Text fw={800} size="md" c="deepNavy.8" style={{ lineHeight: 1.15, letterSpacing: '-0.3px' }}>
                  {SITE_CONFIG.name}
                </Text>
                <Text size="10px" fw={700} c="japaneseRed.6" style={{ letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                  {SITE_CONFIG.badgeSubtitle}
                </Text>
              </Box>
            </Group>
          </Link>

          <nav aria-label="Main navigation" className={classes.navigation}>
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(link.to);

              return (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  variant="subtle"
                  size="xs"
                  color={isActive ? 'japaneseRed' : 'deepNavy'}
                  className={classes.navLink}
                  style={{
                    fontWeight: isActive ? 700 : 500,
                    backgroundColor: isActive ? '#FDF2F0' : 'transparent',
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
            <Button
              component={Link}
              to="/contact"
              variant="filled"
              color="japaneseRed"
              size="xs"
              className={classes.enquire}
            >
              Enquire Now
            </Button>
          </nav>
        </div>
      </Container>
    </Box>
  );
};
