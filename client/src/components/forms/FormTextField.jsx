import React from 'react';
import { Controller } from 'react-hook-form';
import {
  TextField,
  FormControl,
  FormHelperText,
  InputAdornment,
} from '@mui/material';

const FormTextField = ({
  name,
  label,
  control,
  defaultValue = '',
  rules = {},
  helperText,
  type = 'text',
  placeholder,
  disabled = false,
  multiline = false,
  rows = 1,
  startAdornment,
  endAdornment,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      render={({
        field: { onChange, onBlur, value, ref },
        fieldState: { error },
      }) => (
        <FormControl fullWidth error={!!error} variant="outlined">
          <TextField
            label={label}
            value={value || ''}
            onChange={onChange}
            onBlur={onBlur}
            inputRef={ref}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            multiline={multiline}
            rows={rows}
            error={!!error}
            helperText={error?.message || helperText}
            InputProps={{
              startAdornment: startAdornment ? (
                <InputAdornment position="start">{startAdornment}</InputAdornment>
              ) : undefined,
              endAdornment: endAdornment ? (
                <InputAdornment position="end">{endAdornment}</InputAdornment>
              ) : undefined,
            }}
            {...props}
          />
        </FormControl>
      )}
    />
  );
};

export default FormTextField;
