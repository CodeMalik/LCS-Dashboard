'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
} from 'firebase/auth';
import { db } from '@/lib/firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Forgot Password States
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState('');

  // Change Password States
  const [showChangeForm, setShowChangeForm] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [changeLoading, setChangeLoading] = useState(false);
  const [changeError, setChangeError] = useState('');

  // ✅ Email Verification Link States
  const [codeSent, setCodeSent] = useState(false);
  const [verificationLinkSent, setVerificationLinkSent] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [pendingNewPassword, setPendingNewPassword] = useState('');

  const { signIn } = useAuth();
  const router = useRouter();
  const auth = getAuth();

  // Handle Login
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signIn(email, password);
      router.push('/dashboard');
    } catch (error: any) {
      setError(error.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  // Handle Forgot Password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resetEmail) {
      setResetError('Please enter your email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(resetEmail)) {
      setResetError('Please enter a valid email address.');
      return;
    }

    try {
      setResetError('');
      setResetLoading(true);
      await sendPasswordResetEmail(auth, resetEmail);
      setResetSent(true);
    } catch (error: any) {
      console.error('Reset password error:', error);
      setResetError('If this email is registered, a reset link has been sent.');
    } finally {
      setResetLoading(false);
    }
  };

  // ✅ STEP 1: Send verification email link after validating old password
  const handleSendVerificationLink = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !oldPassword || !newPassword || !confirmNewPassword) {
      setChangeError('Please fill in all fields.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setChangeError('New passwords do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setChangeError('New password must be at least 6 characters long.');
      return;
    }

    try {
      setChangeError('');
      setChangeLoading(true);

      // ✅ Validate old password by signing in
      const userCredential = await signInWithEmailAndPassword(auth, email, oldPassword);

      // ✅ Prepare email link action
      const actionCodeSettings = {
        url: window.location.origin + '/login?mode=changepw', // Redirect back here
        handleCodeInApp: true,
      };

      // ✅ Send sign-in link to email
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);

      // ✅ Save pending state
      setPendingEmail(email);
      setPendingNewPassword(newPassword);
      setVerificationLinkSent(true);

      // ✅ Clear password fields for security
      setOldPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (error: any) {
      console.error('Send verification link error:', error);
      setChangeError(
        error.code === 'auth/wrong-password'
          ? 'Old password is incorrect.'
          : 'Failed to send verification email. Please try again.'
      );
    } finally {
      setChangeLoading(false);
    }
  };

  // ✅ STEP 2: Handle email link verification (when user clicks email link)
  useEffect(() => {
    const handleEmailLinkSignIn = async () => {
      if (isSignInWithEmailLink(auth, window.location.href)) {
        // ✅ Get email from localStorage or prompt
        let emailForLink = window.localStorage.getItem('emailForSignIn');
        if (!emailForLink) {
          emailForLink = window.prompt('Please provide your email for confirmation');
          if (!emailForLink) return;
        }

        try {
          const result = await signInWithEmailLink(auth, emailForLink, window.location.href);

          // ✅ Get pending password
          const newPassword = window.localStorage.getItem('pendingNewPassword');
          if (!newPassword) {
            setChangeError('Session expired. Please try again.');
            return;
          }

          // ✅ Update password
          await updatePassword(result.user, newPassword);

          // ✅ Cleanup
          window.localStorage.removeItem('emailForSignIn');
          window.localStorage.removeItem('pendingNewPassword');
          window.history.replaceState({}, document.title, '/login');

          // ✅ Show success
          setChangeError('');
          alert('✅ Password changed successfully! You can now sign in with your new password.');
          setShowChangeForm(false);
          setVerificationLinkSent(false);
          setPendingEmail('');
          setPendingNewPassword('');
        } catch (error: any) {
          console.error('Email link sign-in error:', error);
          setChangeError('Invalid or expired link. Please request a new one.');
        }
      }
    };

    handleEmailLinkSignIn();
  }, []);

  // ✅ Triggered when user clicks "Send Verification Email"
  const handleSendCode = async () => {
    if (!pendingEmail) return;

    // ✅ Save to localStorage for link handling
    window.localStorage.setItem('emailForSignIn', pendingEmail);
    window.localStorage.setItem('pendingNewPassword', pendingNewPassword);

    try {
      const actionCodeSettings = {
        url: window.location.origin + '/login?mode=changepw',
        handleCodeInApp: true,
      };
      await sendSignInLinkToEmail(auth, pendingEmail, actionCodeSettings);
      setCodeSent(true);
    } catch (error: any) {
      setChangeError('Failed to send verification email. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-6 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h1 className="mt-6 text-center text-3xl sm:text-3xl font-extrabold text-gray-900">
            Superadmin
          </h1>

          <h2 className="mt-2 text-center text-2xl sm:text-3xl font-extrabold text-gray-900">
            Sign In
          </h2>
        </div>

        {/* Main Login Form */}
        {!showResetForm && !showChangeForm && !verificationLinkSent && (
          <form className="mt-6 sm:mt-8 space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none pr-10"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.785-3.785L3.26 7.504a5.978 5.978 0 01-.844-2.51 5.978 5.978 0 01.844-2.51l1.78-1.781a1 1 0 011.414 0l14 14a1 1 0 010 1.414l-1.781 1.78a5.978 5.978 0 01-2.51.844 5.978 5.978 0 01-2.51-.844L12.454 16.697z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowResetForm(true)}
                className="text-sm font-medium text-blue-600 hover:text-blue-500 text-center"
              >
                Forgot your password?
              </button>
              <button
                type="button"
                onClick={() => setShowChangeForm(true)}
                className="text-sm font-medium text-blue-600 hover:text-blue-500 text-center"
              >
                Change Password
              </button>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>

            
          </form>
        )}

        {/* Forgot Password Form */}
        {showResetForm && (
          <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-center text-xl font-bold text-gray-900">Reset Password</h3>
              <p className="mt-2 text-center text-sm text-gray-600">
                Enter your email and we’ll send you a link to reset your password.
              </p>
            </div>

            {resetError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded-md text-sm">
                {resetError}
              </div>
            )}

            {resetSent ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-3 py-2 sm:px-4 sm:py-3 rounded-md text-center text-sm">
                ✅ Password reset email sent! Check your inbox.
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <label htmlFor="resetEmail" className="block text-sm font-medium text-gray-700">
                    Email address
                  </label>
                  <input
                    id="resetEmail"
                    name="resetEmail"
                    type="email"
                    required
                    className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none"
                    placeholder="you@example.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    disabled={resetLoading}
                  />
                </div>

                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <button
                    type="submit"
                    disabled={resetLoading}
                    className="flex-1 py-2.5 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                  >
                    {resetLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetForm(false);
                      setResetEmail('');
                      setResetError('');
                      setResetSent(false);
                    }}
                    className="flex-1 py-2.5 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {resetSent && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowResetForm(false);
                    setResetEmail('');
                    setResetError('');
                    setResetSent(false);
                  }}
                  className="text-blue-600 hover:text-blue-500 text-sm"
                >
                  ← Back to Sign In
                </button>
              </div>
            )}
          </div>
        )}

        {/* Change Password Form - Step 1 */}
        {showChangeForm && !verificationLinkSent && (
          <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-center text-xl font-bold text-gray-900">Change Password</h3>
              <p className="mt-2 text-center text-sm text-gray-600">
                Enter your credentials. We’ll send a verification link to your email.
              </p>
            </div>

            {changeError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded-md text-sm">
                {changeError}
              </div>
            )}

            <form onSubmit={handleSendVerificationLink} className="space-y-4">
              <div>
                <label htmlFor="changeEmail" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="changeEmail"
                  name="changeEmail"
                  type="email"
                  required
                  className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={changeLoading}
                />
              </div>

              <div>
                <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-700">
                  Old Password
                </label>
                <div className="relative">
                  <input
                    id="oldPassword"
                    name="oldPassword"
                    type={showOldPassword ? 'text' : 'password'}
                    required
                    className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none pr-10"
                    placeholder="••••••••"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    disabled={changeLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={showOldPassword ? 'Hide password' : 'Show password'}
                  >
                    {showOldPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.785-3.785L3.26 7.504a5.978 5.978 0 01-.844-2.51 5.978 5.978 0 01.844-2.51l1.78-1.781a1 1 0 011.414 0l14 14a1 1 0 010 1.414l-1.781 1.78a5.978 5.978 0 01-2.51.844 5.978 5.978 0 01-2.51-.844L12.454 16.697z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    name="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none pr-10"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={changeLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {showNewPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.785-3.785L3.26 7.504a5.978 5.978 0 01-.844-2.51 5.978 5.978 0 01.844-2.51l1.78-1.781a1 1 0 011.414 0l14 14a1 1 0 010 1.414l-1.781 1.78a5.978 5.978 0 01-2.51.844 5.978 5.978 0 01-2.51-.844L12.454 16.697z" />
                      </svg>
                    )}
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">Must be at least 6 characters.</p>
              </div>

              <div>
                <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirmNewPassword"
                    name="confirmNewPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    className="mt-1 block w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black placeholder-gray-500 appearance-none pr-10"
                    placeholder="••••••••"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    disabled={changeLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.785-3.785L3.26 7.504a5.978 5.978 0 01-.844-2.51 5.978 5.978 0 01.844-2.51l1.78-1.781a1 1 0 011.414 0l14 14a1 1 0 010 1.414l-1.781 1.78a5.978 5.978 0 01-2.51.844 5.978 5.978 0 01-2.51-.844L12.454 16.697z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <button
                  type="submit"
                  disabled={changeLoading}
                  className="flex-1 py-2.5 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                >
                  {changeLoading ? 'Sending Link...' : 'Send Verification Email'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowChangeForm(false);
                    setOldPassword('');
                    setNewPassword('');
                    setConfirmNewPassword('');
                    setChangeError('');
                  }}
                  className="flex-1 py-2.5 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Change Password Form - Step 2: Waiting for Email Link */}
        {verificationLinkSent && (
          <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6 text-center">
            <h3 className="text-xl font-bold text-gray-900">Check Your Email</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              We sent a verification link to <strong>{pendingEmail}</strong>.
              <br />
              Click the link in your email to confirm and change your password.
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              The link will bring you back here to complete the process.
            </p>
            <button
              type="button"
              onClick={() => {
                setVerificationLinkSent(false);
                setPendingEmail('');
                setPendingNewPassword('');
              }}
              className="text-blue-600 hover:text-blue-500 text-sm"
            >
              ← Back to Change Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
}