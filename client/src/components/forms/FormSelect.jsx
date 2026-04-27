import React from 'react';
import { Controller } from 'react-hook-form';
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Chip,
  Box,
} from '@mui/material';

const FormSelect = ({
  name,
  label,
  control,
  defaultValue = '',
  rules = {},
  helperText,
  options = [],
  optionLabel = 'label',
  optionValue = 'value',
  disabled = false,
  multiple = false,
  renderOption,
  placeholder,
  ...props
}) => {
  const renderMenuItem = (option, index) => {
    const label = typeof option === 'string' ? option : option[optionLabel];
    const value = typeof option === 'string' ? option : option[optionValue];
    
    if (renderOption) {
      return renderOption(option, index);
    }
    
    return (
      <MenuItem key={value} value={value}>
        {multiple && (
          <Box mr={1}>
            <Chip label={label} size="small" />
          </Box>
        )}
        {label}
      </MenuItem>
    );
  };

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
          <InputLabel>{label}</InputLabel>
          <Select
            label={label}
            value={value || (multiple ? [] : '')}
            onChange={onChange}
            onBlur={onBlur}
            inputRef={ref}
            disabled={disabled}
            multiple={multiple}
            displayEmpty={!!placeholder}
            renderValue={(selected) => {
              if (multiple) {
                if (selected.length === 0) {
                  return placeholder || label;
                }
                return (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((value) => {
                      const option = options.find(opt => 
                        (typeof opt === 'string' ? opt : opt[optionValue]) === value
                      );
                      const label = option ? 
                        (typeof option === 'string' ? option : option[optionLabel]) : 
                        value;
                      return (
                        <Chip key={value} label={label} size="small" />
                      );
                    })}
                  </Box>
                );
              }
              
              if (selected === '') {
                return placeholder;
              }
              
              const option = options.find(opt => 
                (typeof opt === 'string' ? opt : opt[optionValue]) === selected
              );
              return option ? 
                (typeof option === 'string' ? option : option[optionLabel]) : 
                selected;
            }}
            {...props}
          >
            {placeholder && (
              <MenuItem value="" disabled>
                {placeholder}
              </MenuItem>
            )}
            {options.map(renderMenuItem)}
          </Select>
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
          {error && <FormHelperText error>{error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
};

export default FormSelect;
