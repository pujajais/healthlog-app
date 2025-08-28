
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface LandingPageProps {
  onSignIn: () => void;
  onSignUp: () => void;
  onDemo: () => void;
}

export function LandingPage({ onSignIn, onSignUp, onDemo }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            H
          </div>
          <CardTitle className="text-3xl font-bold">HealthLog</CardTitle>
          <CardDescription className="text-lg">
            Your AI Health Companion
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground">
            Track symptoms, discover patterns, and take control of your wellness journey with AI-powered insights.
          </p>
          
          <div className="space-y-3">
            <Button 
              onClick={onSignIn}
              className="w-full"
              size="lg"
            >
              Sign In
            </Button>
            
            <Button 
              onClick={onSignUp}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Sign Up
            </Button>
            
            <Button 
              onClick={onDemo}
              variant="ghost"
              className="w-full"
              size="lg"
            >
              Try Demo
            </Button>
          </div>
          
          <div className="text-center text-sm text-muted-foreground space-y-1">
            <p>✓ Privacy-first design</p>
            <p>✓ Your data stays yours</p>
            <p>✓ No medical device claims</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
