import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/forms/AuthCard';
import FormField from '../components/forms/FormField';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import useForm from '../hooks/useForm';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { values, handleChange } = useForm({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await login(values.email, values.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to see your cart and orders."
      footer={
        <>
          New to NYX?{' '}
          <Link className="text-[#a855f7] hover:underline" to="/signup">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert>{error}</Alert>
        <FormField label="Email" name="email" type="email" placeholder="you@email.com" required autoComplete="email" value={values.email} onChange={handleChange} />
        <FormField label="Password" name="password" type="password" placeholder="Your password" required autoComplete="current-password" value={values.password} onChange={handleChange} />
        <Button type="submit" loading={submitting} className="w-full">
          Log in
        </Button>
      </form>
    </AuthCard>
  );
}
