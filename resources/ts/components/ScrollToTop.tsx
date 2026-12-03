import { useState, useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Fab, Tooltip, Zoom, useTheme, useMediaQuery } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

const guideLinks = import.meta.glob<string>(['../../data/*-seo.json', '!../../data/home-v2-seo.json'], {
  eager: true, import: 'askLink',
});

function AskButton({ href, small }: { href: string; small: boolean }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 30_000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;
  return <Tooltip title="Задать вопрос в Телеграм" placement="left">
    <Fab href={href} target="_blank" rel="noopener noreferrer" color="primary"
      size={small ? 'small' : 'medium'} aria-label="Задать вопрос в Телеграм">
      <HelpOutlineIcon />
    </Fab>
  </Tooltip>;
}

export const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const theme = useTheme();
  
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const slug = /^\/guides\/([^/]+)\/?$/i.exec(pathname)?.[1]?.toLowerCase();
  const askLink = slug && guideLinks[`../../data/${slug}-seo.json`]?.trim();

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    // Links to guide sections are handled by ScrollToHash.
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, search, hash]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Box sx={{ position: 'fixed', bottom: { xs: 16, sm: 24 }, right: { xs: 16, sm: 24 },
      zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
    {askLink && <AskButton key={slug} href={askLink} small={isMobile} />}
    <Zoom in={isVisible} mountOnEnter unmountOnExit>
      <Fab
        color="primary"
        aria-label="наверх"
        onClick={scrollToTop}
        size={isMobile ? "small" : "medium"} 
      >
        <KeyboardArrowUpIcon />
      </Fab>
    </Zoom>
    </Box>
  );
};
