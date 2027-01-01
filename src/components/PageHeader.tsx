import React from 'react';
import { IconButton, Typography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import styled from '@emotion/styled';

interface Props {
  title: string;
  onBack: () => void;
  isDark: boolean;
  action?: React.ReactNode;
}

const Header = styled.div<{ isDark: boolean }>`
  display: flex;
  align-items: center;
  padding: 0.6rem 0.75rem 0.4rem;
  border-bottom: 1px solid ${({ isDark }) => (isDark ? '#2a2a2a' : '#e0e0e0')};
  background: ${({ isDark }) => (isDark ? '#1a1a1a' : '#fff')};
  position: sticky;
  top: 0;
  z-index: 10;
  gap: 0.25rem;
`;

const PageHeader: React.FC<Props> = ({ title, onBack, isDark, action }) => (
  <Header isDark={isDark}>
    <IconButton size="small" onClick={onBack} sx={{ color: isDark ? '#f5f5f5' : '#111' }}>
      <ArrowBack fontSize="small" />
    </IconButton>
    <Typography variant="subtitle1" fontWeight={700} sx={{ flex: 1, fontSize: '0.95rem' }}>
      {title}
    </Typography>
    {action}
  </Header>
);

export default PageHeader;
