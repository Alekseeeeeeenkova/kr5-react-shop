import { TextField } from '@mui/material';

// Получаем значение, обработчик и ошибку через props.
// TextField показывает сообщение под полем и выделяет его при ошибке.
export default function FormField({
  name,
  label,
  value,
  onChange,
  error,
  as = 'input',
  type = 'text',
  required = false,
  ...rest
}) {
  return (
    <TextField
      fullWidth
      name={name}
      label={label}
      type={type}
      required={required}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || ' '}
      multiline={as === 'textarea'}
      minRows={as === 'textarea' ? 3 : undefined}
      {...rest}
    />
  );
}
