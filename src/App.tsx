
import React, { useState } from 'react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { LandingPage } from '@/components/auth/LandingPage';
import { SignInForm } from '@/components/auth/SignInForm';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { MainApp } from '@/components/MainApp';
import { Toaster } from '@/components/ui/toaster';

type AuthState = 'landing' | 'signin' | 'signup' | 'demo';

function AuthenticatedApp() {
  const { user, loading } = useAuth();
  const [authState, setAuthState] = useState<AuthState>('landing');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading HealthLog...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <MainApp />;
  }

  if (authState === 'demo') {
    return <MainApp />;
  }

  switch (authState) {
    case 'signin':
      return (
        <SignInForm
          onBackToLanding={() => setAuthState('landing')}
          onSwitchToSignUp={() => setAuthState('signup')}
        />
      );
    case 'signup':
      return (
        <SignUpForm
          onBackToLanding={() => setAuthState('landing')}
          onSwitchToSignIn={() => setAuthState('signin')}
        />
      );
    default:
      return (
        <LandingPage
          onSignIn={() => setAuthState('signin')}
          onSignUp={() => setAuthState('signup')}
          onDemo={() => setAuthState('demo')}
        />
      );
  }
}

function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
      <Toaster />
    </AuthProvider>
  );
}

export default App;
