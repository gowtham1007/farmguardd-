import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  IconButton,
  Collapse,
  useTheme,
} from '@mui/material';
import {
  CheckCircle,
  Error,
  Warning,
  Info,
  Close,
} from '@mui/icons-material';

const EnhancedAlert = ({
  type = 'info',
  title,
  message,
  severity,
  variant = 'filled',
  closable = true,
  onClose,
  sx = {},
  ...props
}) => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);

  const getSeverity = () => {
    if (severity) return severity;
    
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

  const getIcon = () => {
    switch (getSeverity()) {
      case 'success':
        return <CheckCircle fontSize="inherit" />;
      case 'error':
        return <Error fontSize="inherit" />;
      case 'warning':
        return <Warning fontSize="inherit" />;
      case 'info':
      default:
        return <Info fontSize="inherit" />;
    }
  };

  const handleClose = () => {
    setOpen(false);
    if (onClose) onClose();
  };

  return (
    <Collapse in={open}>
      <Alert
        severity={getSeverity()}
        variant={variant}
        icon={getIcon()}
        action={
          closable ? (
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={handleClose}
            >
              <Close fontSize="inherit" />
            </IconButton>
          ) : null
        }
        sx={{
          borderRadius: 2,
          mb: 2,
          '& .MuiAlert-message': {
            width: '100%',
          },
          ...sx,
        }}
        {...props}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {message}
      </Alert>
    </Collapse>
  );
};

export const SuccessAlert = (props) => (
  <EnhancedAlert type="success" {...props} />
);

export const ErrorAlert = (props) => (
  <EnhancedAlert type="error" {...props} />
);

export const WarningAlert = (props) => (
  <EnhancedAlert type="warning" {...props} />
);

export const InfoAlert = (props) => (
  <EnhancedAlert type="info" {...props} />
);

export default EnhancedAlert;
