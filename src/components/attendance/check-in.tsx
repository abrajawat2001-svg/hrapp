"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LocateFixed, Loader2, CheckCircle, XCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

export function CheckIn() {
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [status, setStatus] = useState<'idle' | 'locating' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCheckIn = () => {
    setIsCheckingIn(true);
    setStatus('locating');
    setError(null);
    setLocation(null);

    if (!navigator.geolocation) {
      setStatus('error');
      setError("Geolocation is not supported by your browser.");
      setIsCheckingIn(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
        setStatus('success');
        setIsCheckingIn(false);
        toast({
            title: "Check-in Successful",
            description: `Your attendance has been recorded at ${new Date().toLocaleTimeString()}`,
            variant: 'default',
        })
      },
      () => {
        setStatus('error');
        setError("Unable to retrieve your location. Please enable location services.");
        setIsCheckingIn(false);
        toast({
            title: "Check-in Failed",
            description: "Please enable location services and try again.",
            variant: 'destructive',
        })
      }
    );
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Daily Check-in</CardTitle>
        <CardDescription>Mark your attendance for today.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4 text-center p-8">
        <div className="p-4 bg-primary/10 rounded-full">
            <LocateFixed className="h-10 w-10 text-primary" />
        </div>
        <p className="text-muted-foreground">Click the button below to check-in with your current location.</p>
        <Button onClick={handleCheckIn} disabled={isCheckingIn} className="w-full">
          {isCheckingIn ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Checking in...
            </>
          ) : (
            "Check-in Now"
          )}
        </Button>
        
        {status === 'success' && location && (
            <div className="text-sm text-green-600 flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded-md">
                <CheckCircle className="h-4 w-4" />
                <span>Check-in successful! Location captured.</span>
            </div>
        )}
        {status === 'error' && error && (
            <div className="text-sm text-red-600 flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-md">
                <XCircle className="h-4 w-4" />
                <span>{error}</span>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
