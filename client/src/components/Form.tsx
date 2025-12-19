import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, X } from 'lucide-react';

interface FormData {
  name?: string;
  email: string;
  password: string;
}

interface InputFieldProps {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
}

interface SignupLoginProps {
  isOpen?: boolean;
  onClose?: () => void;
  defaultMode?: 'login' | 'signup';
}

const InputField: React.FC<InputFieldProps> = ({
  id,
  type,
  label,
  placeholder,
  icon,
  value,
  onChange,
  error,
  required = false
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400">
          {React.cloneElement(icon as React.ReactElement, { size: 16 })}
        </div>
        <input
          id={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full pl-8 pr-${isPassword ? '8' : '3'} py-2 text-sm bg-white border-2 rounded-lg focus:outline-none focus:border-[hsl(var(--primary))] transition-colors ${
            error ? 'border-red-500' : 'border-[hsl(var(--border))]'
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

const SignupLogin: React.FC<SignupLoginProps> = ({ 
  isOpen = true, 
  onClose,
  defaultMode = 'login' 
}) => {
  const [isLogin, setIsLogin] = useState(defaultMode === 'login');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleSubmit = () => {
    const newErrors: Partial<FormData> = {};

    if (!isLogin && (!formData.name || formData.name.trim().length < 2)) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      console.log(isLogin ? 'Login data:' : 'Signup data:', formData);
      alert(`${isLogin ? 'Login' : 'Signup'} successful!`);
      setIsSubmitting(false);
      onClose?.();
    }, 1500);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '' });
    setErrors({});
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        :root {
          --primary: 158 64% 35%;
          --border: 160 15% 75%;
        }
      `}</style>
      
      <div className="w-full">
        <div className="bg-white border-2 border-[hsl(var(--border))] rounded-xl p-6 space-y-4">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
          )}

          <div className="text-center space-y-1">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[hsl(var(--primary))] rounded-xl mb-2">
              <Lock className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h1>
            <p className="text-xs text-gray-600">
              {isLogin ? 'Sign in to your account' : 'Sign up to get started'}
            </p>
          </div>

          <div className="space-y-3" onKeyPress={handleKeyPress}>
            {!isLogin && (
              <InputField
                id="name"
                type="text"
                label="Full Name"
                placeholder="John Doe"
                icon={<User />}
                value={formData.name || ''}
                onChange={handleInputChange('name')}
                error={errors.name}
                required
              />
            )}

            <InputField
              id="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              icon={<Mail />}
              value={formData.email}
              onChange={handleInputChange('email')}
              error={errors.email}
              required
            />

            <InputField
              id="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              icon={<Lock />}
              value={formData.password}
              onChange={handleInputChange('password')}
              error={errors.password}
              required
            />

            {isLogin && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-3.5 h-3.5 rounded border-[hsl(var(--border))]"
                  />
                  <span className="text-gray-700">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-[hsl(var(--primary))] hover:underline font-medium"
                >
                  Forgot?
                </button>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-[hsl(var(--primary))] text-white py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  {isLogin ? 'Sign in' : 'Create account'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

          <div className="text-center text-xs text-gray-600">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={toggleMode}
              className="text-[hsl(var(--primary))] hover:underline font-medium"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>

          {!isLogin && (
            <p className="text-[10px] text-center text-gray-500 leading-tight">
              By signing up, you agree to our{' '}
              <button type="button" className="text-[hsl(var(--primary))] hover:underline">
                Terms
              </button>{' '}
              and{' '}
              <button type="button" className="text-[hsl(var(--primary))] hover:underline">
                Privacy Policy
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default SignupLogin;