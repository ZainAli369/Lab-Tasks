import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/forms/AuthCard';
import FormField from '../components/forms/FormField';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import useForm from '../hooks/useForm';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { values, handleChange } = useForm({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.password !== values.confirm) {
      setError('Passwords do not match');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const { confirm, phone, ...data } = values;
      await signup(phone ? { ...data, phone } : data);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Save your cart, track orders and get early access to drops."
      footer={
        <>
          Already have an account?{' '}
          <Link className="text-[#a855f7] hover:underline" to="/login">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert>{error}</Alert>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" name="firstName" placeholder="Zain" required autoComplete="given-name" value={values.firstName} onChange={handleChange} />
          <FormField label="Last name" name="lastName" placeholder="Ahmed" required autoComplete="family-name" value={values.lastName} onChange={handleChange} />
        </div>
        <FormField label="Email" name="email" type="email" placeholder="you@email.com" required autoComplete="email" value={values.email} onChange={handleChange} />
        <FormField label="Phone (optional)" name="phone" type="tel" placeholder="03XX XXXXXXX" autoComplete="tel" value={values.phone} onChange={handleChange} />
        <FormField label="Password" name="password" type="password" placeholder="At least 8 characters" required minLength={8} autoComplete="new-password" value={values.password} onChange={handleChange} />
        <FormField label="Confirm password" name="confirm" type="password" placeholder="Repeat password" required minLength={8} autoComplete="new-password" value={values.confirm} onChange={handleChange} />
        <label className="flex items-start gap-3 text-sm text-[#9a97b0]">
          <input type="checkbox" required className="mt-1 accent-[#a855f7]" /> I agree to the terms and privacy policy.
        </label>
        <Button type="submit" loading={submitting} className="w-full">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
