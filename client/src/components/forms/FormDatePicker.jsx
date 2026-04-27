import React from 'react';
import { Controller } from 'react-hook-form';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  FormControl,
  FormHelperText,
} from '@mui/material';

const FormDatePicker = ({
  name,
  label,
  control,
  defaultValue = null,
  rules = {},
  helperText,
  disabled = false,
  minDate,
  maxDate,
  ...props
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        rules={rules}
        render={({
          field: { onChange, onBlur, value, ref },
          fieldState: { error },
        }) => (
          <FormControl fullWidth error={!!error}>
            <DatePicker
              label={label}
              value={value || null}
              onChange={onChange}
              onBlur={onBlur}
              inputRef={ref}
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
              slotProps={{
                textField: {
                  error: !!error,
                  helperText: error?.message || helperText,
                  fullWidth: true,
                },
              }}
              {...props}
            />
          </FormControl>
        )}
      />
    </LocalizationProvider>
  );
};

export default FormDatePicker;
