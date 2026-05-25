import { TextField, NumberField, SelectField, TextareaField, CheckboxField, DisplayField } from '.';

export function renderField(field, value, onChange) {
  switch (field.type) {
    case 'text':     return <TextField     key={field.name} field={field} value={value} onChange={onChange} />;
    case 'number':   return <NumberField   key={field.name} field={field} value={value} onChange={onChange} />;
    case 'select':   return <SelectField   key={field.name} field={field} value={value} onChange={onChange} />;
    case 'textarea': return <TextareaField key={field.name} field={field} value={value} onChange={onChange} />;
    case 'checkbox': return <CheckboxField key={field.name} field={field} value={value} onChange={onChange} />;
    case 'display':  return <DisplayField  key={field.name || field.label} field={field} />;
    default:         return null;
  }
}