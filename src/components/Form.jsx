import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../utils/cn';
import { Eye, EyeOff, AlertCircle, CheckCircle, Info } from 'lucide-react';

// Form Context
const FormContext = React.createContext();

// Main Form Component
export const Form = ({ 
  onSubmit, 
  validation = {}, 
  className, 
  children,
  initialValues = {},
  resetOnSubmit = false
}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    const fieldValidation = validation[name];
    if (!fieldValidation) return null;

    for (const rule of fieldValidation) {
      if (rule.required && (!value || value.toString().trim() === '')) {
        return rule.message || `${name} is required`;
      }
      
      if (rule.minLength && value && value.length < rule.minLength) {
        return rule.message || `${name} must be at least ${rule.minLength} characters`;
      }
      
      if (rule.maxLength && value && value.length > rule.maxLength) {
        return rule.message || `${name} must be no more than ${rule.maxLength} characters`;
      }
      
      if (rule.pattern && value && !rule.pattern.test(value)) {
        return rule.message || `${name} format is invalid`;
      }
      
      if (rule.custom && value) {
        const customError = rule.custom(value, values);
        if (customError) return customError;
      }
    }
    
    return null;
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(validation).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) newErrors[name] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mark all fields as touched
    const allTouched = {};
    Object.keys(validation).forEach(name => {
      allTouched[name] = true;
    });
    setTouched(allTouched);
    
    if (validateForm()) {
      try {
        await onSubmit?.(values);
        if (resetOnSubmit) {
          setValues(initialValues);
          setTouched({});
          setErrors({});
        }
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
    
    setIsSubmitting(false);
  };

  const setValue = (name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const setFieldTouched = (name, isTouched = true) => {
    setTouched(prev => ({ ...prev, [name]: isTouched }));
    
    if (isTouched) {
      const error = validateField(name, values[name]);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const contextValue = {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setFieldTouched,
    validateField
  };

  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
        {children}
      </form>
    </FormContext.Provider>
  );
};

// Input Component
export const Input = ({ 
  name, 
  label, 
  type = 'text', 
  placeholder, 
  className, 
  inputClassName,
  disabled,
  required,
  helperText,
  ...props 
}) => {
  const { values, errors, touched, setValue, setFieldTouched } = React.useContext(FormContext);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef(null);
  
  const value = values[name] || '';
  const error = touched[name] && errors[name];
  const hasError = Boolean(error);

  const handleChange = (e) => {
    setValue(name, e.target.value);
  };

  const handleBlur = () => {
    setFieldTouched(name, true);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          ref={inputRef}
          type={inputType}
          name={name}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full px-4 py-3 border rounded-xl shadow-sm transition-all duration-300',
            'focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:shadow-lg',
            'bg-gradient-to-r from-white to-purple-50 border-purple-200 text-neutral-900',
            'hover:border-purple-300 hover:shadow-md',
            'disabled:bg-neutral-50 disabled:text-neutral-500 disabled:cursor-not-allowed',
            hasError 
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50' 
              : 'border-purple-200',
            type === 'password' && 'pr-10',
            inputClassName
          )}
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-purple-400 hover:text-purple-600 transition-colors duration-200"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>
      
      {error && (
        <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {helperText && !error && (
        <div className="flex items-center space-x-2 text-sm text-purple-600 bg-purple-50 p-2 rounded-lg border border-purple-200">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>{helperText}</span>
        </div>
      )}
    </div>
  );
};

// Textarea Component
export const Textarea = ({ 
  name, 
  label, 
  placeholder, 
  rows = 4, 
  className, 
  textareaClassName,
  disabled,
  required,
  helperText,
  ...props 
}) => {
  const { values, errors, touched, setValue, setFieldTouched } = React.useContext(FormContext);
  
  const value = values[name] || '';
  const error = touched[name] && errors[name];
  const hasError = Boolean(error);

  const handleChange = (e) => {
    setValue(name, e.target.value);
  };

  const handleBlur = () => {
    setFieldTouched(name, true);
  };

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <textarea
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={cn(
          'w-full px-4 py-3 border rounded-xl shadow-sm transition-all duration-300 resize-vertical',
          'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:shadow-lg',
          'bg-gradient-to-br from-white to-indigo-50 border-indigo-200 text-neutral-900',
          'hover:border-indigo-300 hover:shadow-md',
          'disabled:bg-neutral-50 disabled:text-neutral-500 disabled:cursor-not-allowed',
          hasError 
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50' 
            : 'border-indigo-200',
          textareaClassName
        )}
        {...props}
      />
      
      {error && (
        <div className="flex items-center space-x-2 text-sm text-red-600">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {helperText && !error && (
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>{helperText}</span>
        </div>
      )}
    </div>
  );
};

// Select Component
export const Select = ({ 
  name, 
  label, 
  options = [], 
  placeholder = 'Select an option', 
  className, 
  selectClassName,
  disabled,
  required,
  helperText,
  ...props 
}) => {
  const { values, errors, touched, setValue, setFieldTouched } = React.useContext(FormContext);
  
  const value = values[name] || '';
  const error = touched[name] && errors[name];
  const hasError = Boolean(error);

  const handleChange = (e) => {
    setValue(name, e.target.value);
  };

  const handleBlur = () => {
    setFieldTouched(name, true);
  };

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <select
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        className={cn(
          'w-full px-4 py-3 border rounded-xl shadow-sm transition-all duration-300',
          'focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 focus:shadow-lg',
          'bg-gradient-to-r from-white to-pink-50 border-pink-200 text-neutral-900',
          'hover:border-pink-300 hover:shadow-md',
          'disabled:bg-neutral-50 disabled:text-neutral-500 disabled:cursor-not-allowed',
          hasError 
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50' 
            : 'border-pink-200',
          selectClassName
        )}
        {...props}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <div className="flex items-center space-x-2 text-sm text-red-600">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {helperText && !error && (
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>{helperText}</span>
        </div>
      )}
    </div>
  );
};

// Checkbox Component
export const Checkbox = ({ 
  name, 
  label, 
  className, 
  disabled,
  required,
  helperText,
  ...props 
}) => {
  const { values, errors, touched, setValue, setFieldTouched } = React.useContext(FormContext);
  
  const checked = Boolean(values[name]);
  const error = touched[name] && errors[name];
  const hasError = Boolean(error);

  const handleChange = (e) => {
    setValue(name, e.target.checked);
  };

  const handleBlur = () => {
    setFieldTouched(name, true);
  };

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          className={cn(
            'mt-1 h-5 w-5 rounded-lg border-2 border-purple-300 text-purple-600 focus:ring-purple-500 focus:ring-2',
            'bg-gradient-to-br from-white to-purple-50 transition-all duration-200',
            'hover:border-purple-400 hover:shadow-md',
            'checked:bg-gradient-to-br checked:from-purple-500 checked:to-purple-600',
            'disabled:cursor-not-allowed disabled:opacity-50',
            hasError && 'border-red-500'
          )}
          {...props}
        />
        {label && (
          <label className="block text-sm text-neutral-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
      </div>
      
      {error && (
        <div className="flex items-center space-x-2 text-sm text-red-600">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {helperText && !error && (
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>{helperText}</span>
        </div>
      )}
    </div>
  );
};

// Submit Button Component
export const SubmitButton = ({ children, className, ...props }) => {
  const { isSubmitting } = React.useContext(FormContext);
  
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={cn(
        'w-full px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white rounded-xl font-semibold',
        'hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 hover:shadow-lg hover:scale-100',
        'focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
        'transition-all duration-300 shadow-md',
        'active:scale-95',
        className
      )}
      {...props}
    >
      {isSubmitting ? 'Submitting...' : children}
    </button>
  );
};

export default Form;