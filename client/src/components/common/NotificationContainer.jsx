import React, { useEffect } from 'react';
import { Box, Snackbar, Alert } from '@mui/material';
import { useAppStore } from '../../stores/useAppStore';

const NotificationContainer = () => {
  const { notifications, removeNotification } = useAppStore();
  const [openNotifications, setOpenNotifications] = React.useState(new Set());

  useEffect(() => {
    // Auto-open new notifications
    notifications.forEach(notification => {
      if (!openNotifications.has(notification.id)) {
        setOpenNotifications(prev => new Set(prev).add(notification.id));
      }
    });
  }, [notifications, openNotifications]);

  const handleClose = (notificationId, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenNotifications(prev => {
      const newSet = new Set(prev);
      newSet.delete(notificationId);
      return newSet;
    });
    removeNotification(notificationId);
  };

  const getAlertSeverity = (type) => {
    switch (type) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
      default:
        return 'info';
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 20,
        right: 20,
        zIndex: (theme) => theme.zIndex.snackbar,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      {notifications.map((notification) => (
        <Snackbar
          key={notification.id}
          open={openNotifications.has(notification.id)}
          autoHideDuration={6000}
          onClose={(event, reason) => handleClose(notification.id, reason)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            position: 'relative',
            marginBottom: 1,
          }}
        >
          <Alert
            onClose={() => handleClose(notification.id, 'manual')}
            severity={getAlertSeverity(notification.type)}
            variant="filled"
            sx={{
              minWidth: 300,
              boxShadow: (theme) => theme.shadows[6],
            }}
          >
            {notification.title && (
              <Box component="strong" sx={{ display: 'block', mb: 0.5 }}>
                {notification.title}
              </Box>
            )}
            {notification.message}
          </Alert>
        </Snackbar>
      ))}
    </Box>
  );
};

export default NotificationContainer;
