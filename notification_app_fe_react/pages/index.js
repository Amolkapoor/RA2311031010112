import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Tabs,
  Tab,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Alert,
  Pagination,
  Stack,
  TextField,
  InputAdornment,
  Skeleton,
  Fade,
  Button,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ClearIcon from '@mui/icons-material/Clear';
import RefreshIcon from '@mui/icons-material/Refresh';
import Link from 'next/link';

const ACCESS_CODE = 'QkbpxH';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <Fade in={value === index} timeout={300}>
      <div role="tabpanel" hidden={value !== index} {...other}>
        {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
      </div>
    </Fade>
  );
}

function LoadingSkeleton() {
  return (
    <Stack spacing={2}>
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <CardContent>
            <Skeleton variant="text" width="60%" height={24} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="40%" height={16} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width={100} height={28} />
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}

export default function Home() {
  const [tabValue, setTabValue] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0);
    setSearchTerm('');
  };

  const fetchNotifications = async (pageNum = 0, type = null) => {
    setLoading(true);
    setError(null);
    try {
      let url = `/api/notifications?limit=${limit}&page=${pageNum}`;
      if (type) {
        url += `&notification_type=${type}`;
      }
      const res = await fetch(url, {
        headers: { 'x-access-code': ACCESS_CODE },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setNotifications(data.notifications || []);
      setFilteredNotifications(data.notifications || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || 'Failed to fetch notifications');
      setNotifications([]);
      setFilteredNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tabValue === 0) {
      fetchNotifications(page);
    } else if (tabValue === 1) {
      fetchNotifications(page, 'Placement');
    } else if (tabValue === 2) {
      fetchNotifications(page, 'Result');
    } else if (tabValue === 3) {
      fetchNotifications(page, 'Event');
    }
  }, [tabValue, page]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredNotifications(notifications);
    } else {
      const filtered = notifications.filter((n) =>
        n.Message.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredNotifications(filtered);
    }
  }, [searchTerm, notifications]);

  const notificationTypeLabel = {
    0: 'All Notifications',
    1: 'Placement',
    2: 'Result',
    3: 'Event',
  };

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'placement':
        return <EmojiEventsIcon sx={{ fontSize: 20 }} />;
      case 'result':
        return <SchoolIcon sx={{ fontSize: 20 }} />;
      case 'event':
        return <EventIcon sx={{ fontSize: 20 }} />;
      default:
        return null;
    }
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'placement':
        return { bg: '#dbeafe', text: '#1e40af' };
      case 'result':
        return { bg: '#dcfce7', text: '#166534' };
      case 'event':
        return { bg: '#fed7aa', text: '#92400e' };
      default:
        return { bg: '#e5e7eb', text: '#374151' };
    }
  };

  const handleRefresh = () => {
    setPage(0);
    setSearchTerm('');
    fetchNotifications(0, tabValue === 0 ? null : notificationTypeLabel[tabValue]);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
      {/* Header */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                background: 'linear-gradient(135deg, #2563eb 0%, #10b981 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              📢 Campus Notifications
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ fontSize: '0.95rem' }}>
              Stay updated with placement drives, results, and campus events
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleRefresh}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Paper
        sx={{
          mb: 3,
          background: 'white',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="notification tabs"
          sx={{
            '& .MuiTabs-indicator': {
              height: 3,
              background: 'linear-gradient(90deg, #2563eb, #10b981)',
            },
          }}
        >
          <Tab label="📋 All Notifications" />
          <Tab label="🏆 Placement" />
          <Tab label="📊 Result" />
          <Tab label="🎉 Event" />
        </Tabs>
      </Paper>

      {/* Search Bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search notifications..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#6b7280' }} />
              </InputAdornment>
            ),
            endAdornment: searchTerm && (
              <InputAdornment position="end">
                <Box
                  onClick={() => setSearchTerm('')}
                  sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <ClearIcon sx={{ color: '#9ca3af', fontSize: 20 }} />
                </Box>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              background: 'white',
              borderRadius: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              },
              '&.Mui-focused': {
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                '& fieldset': {
                  borderColor: '#2563eb',
                },
              },
            },
          }}
        />
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <NotificationList
          notifications={filteredNotifications}
          loading={loading}
          error={error}
          getTypeIcon={getTypeIcon}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={notifications.length}
          limit={limit}
          searchTerm={searchTerm}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <NotificationList
          notifications={filteredNotifications}
          loading={loading}
          error={error}
          getTypeIcon={getTypeIcon}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={notifications.length}
          limit={limit}
          searchTerm={searchTerm}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <NotificationList
          notifications={filteredNotifications}
          loading={loading}
          error={error}
          getTypeIcon={getTypeIcon}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={notifications.length}
          limit={limit}
          searchTerm={searchTerm}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <NotificationList
          notifications={filteredNotifications}
          loading={loading}
          error={error}
          getTypeIcon={getTypeIcon}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={notifications.length}
          limit={limit}
          searchTerm={searchTerm}
        />
      </TabPanel>
    </Container>
  );
}

function NotificationList({
  notifications,
  loading,
  error,
  getTypeIcon,
  getTypeColor,
  page,
  setPage,
  total,
  limit,
  searchTerm,
}) {
  if (error) {
    return (
      <Alert
        severity="error"
        sx={{
          borderRadius: 2,
          fontSize: '0.95rem',
          '& .MuiAlert-icon': { fontSize: 24 },
        }}
      >
        ❌ {error}
      </Alert>
    );
  }

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!notifications || notifications.length === 0) {
    return (
      <Alert
        severity="info"
        sx={{
          borderRadius: 2,
          fontSize: '0.95rem',
          background: 'linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%)',
          border: '1px solid #bfdbfe',
          color: '#1e40af',
          '& .MuiAlert-icon': {
            fontSize: 24,
            color: '#1e40af',
          },
        }}
      >
        {searchTerm ? '🔍 No notifications match your search' : '📭 No notifications available'}
      </Alert>
    );
  }

  const totalPages = Math.ceil(total / limit);
  const handlePageChange = (event, value) => {
    setPage(value - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box>
      <Stack spacing={2.5} sx={{ mb: 4 }}>
        {notifications.map((notif, index) => {
          const colors = getTypeColor(notif.Type);
          return (
            <Fade in={true} timeout={300 + index * 50} key={notif.ID}>
              <Card
                sx={{
                  background: 'white',
                  overflow: 'hidden',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 4,
                    background: `linear-gradient(180deg, ${colors.text} 0%, ${colors.bg} 100%)`,
                  },
                }}
              >
                <CardContent sx={{ pl: 3, py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: '#1f2937',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                          }}
                        >
                          {notif.Message}
                        </Typography>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: '#6b7280',
                          mb: 2,
                          fontSize: '0.85rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        🕒 {new Date(notif.Timestamp).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip
                          icon={getTypeIcon(notif.Type)}
                          label={notif.Type}
                          size="small"
                          sx={{
                            background: colors.bg,
                            color: colors.text,
                            fontWeight: 600,
                            '& .MuiChip-icon': {
                              color: colors.text,
                              marginLeft: '8px !important',
                            },
                          }}
                        />
                      </Box>
                    </Box>

                    <Box sx={{ textAlign: 'right', pt: 0.5 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#9ca3af',
                          fontSize: '0.75rem',
                          display: 'block',
                          wordBreak: 'break-all',
                          maxWidth: 150,
                          fontFamily: 'monospace',
                        }}
                      >
                        {notif.ID.substring(0, 12)}...
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Fade>
          );
        })}
      </Stack>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, mb: 2 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={handlePageChange}
            color="primary"
            size="large"
            sx={{
              '& .MuiPaginationItem-root': {
                borderRadius: 1,
                fontWeight: 600,
                transition: 'all 0.3s ease',
                '&.Mui-selected': {
                  background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                },
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
}
