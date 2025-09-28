"use client";

import type { AuraResultData } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import AuraVisualization from "./aura-visualization";
import { BrainCircuit, Sparkles, User, Calendar, MapPin, Heart, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

interface AuraResultProps {
  result: AuraResultData | null;
  isLoading: boolean;
  error: string | null;
}

const InfoItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
  <div className="flex items-start gap-3 text-sm">
    <Icon className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
    <div>
      <p className="font-semibold text-muted-foreground">{label}</p>
      <p className="font-body">{value}</p>
    </div>
  </div>
);

export default function AuraResult({ result, isLoading, error }: AuraResultProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Card className="h-full flex items-center justify-center border-dashed border-destructive/50 bg-destructive/10">
        <Alert variant="destructive" className="max-w-md border-0">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-headline text-2xl">A disturbance in the ether...</AlertTitle>
          <AlertDescription className="font-body">
            {error}
          </AlertDescription>
        </Alert>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="h-full flex flex-col items-center justify-center text-center p-8 border-dashed">
        <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center mb-4">
           <Sparkles className="w-16 h-16 text-muted-foreground/50" />
        </div>
        <h2 className="text-2xl font-headline">Your Aura Awaits</h2>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Complete the form to connect with your inner energies and reveal the colors of your spirit.
        </p>
      </Card>
    );
  }
  
  return (
    <div className="relative overflow-hidden rounded-lg">
      <div className="absolute inset-0">
        <AuraVisualization color={result.dominantColor} />
      </div>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px bg-border/20">
        <Card className="rounded-none rounded-tl-lg rounded-bl-lg bg-card/80 backdrop-blur-sm border-0">
          <CardHeader>
            <CardTitle className="font-headline text-3xl flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-primary" />
              Your Aura Profile
            </CardTitle>
            <CardDescription>An insight into the energy you project.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
                <p className="font-semibold text-muted-foreground">Dominant Color</p>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: result.dominantColor}}></div>
                    <p className="text-lg font-bold" style={{color: result.dominantColor}}>{result.dominantColor}</p>
                </div>
            </div>
             <p className="font-body text-base !mt-6">{result.auraDescription}</p>
             <p className="text-base"><strong className="font-semibold text-muted-foreground">Qualities:</strong> {result.perceivedQualities}</p>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-px">
          <Card className="rounded-none rounded-tr-lg bg-card/80 backdrop-blur-sm border-0">
             <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                  <BrainCircuit className="w-6 h-6 text-primary" />
                  Personalized Guidance
                </CardTitle>
              </CardHeader>
            <CardContent>
               <Accordion type="single" collapsible defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="font-headline text-lg">Your Recommendations</AccordionTrigger>
                  <AccordionContent className="font-body text-base">
                    {result.recommendations}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
          <Card className="rounded-none rounded-br-lg bg-card/80 backdrop-blur-sm border-0">
             <CardHeader>
              <CardTitle className="font-headline text-2xl">Session Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-4 gap-y-6">
              <InfoItem icon={User} label="Name" value={result.name} />
              <InfoItem icon={Calendar} label="Birthdate" value={format(result.birthdate, "PPP")} />
              <InfoItem icon={MapPin} label="Location" value={result.location} />
              <InfoItem icon={Heart} label="Emotional State" value={result.emotionalState} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
     <div className="relative overflow-hidden rounded-lg">
      <div className="absolute inset-0 bg-muted animate-pulse"></div>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px bg-border/20">
        <Card className="rounded-none rounded-tl-lg rounded-bl-lg bg-card/80 backdrop-blur-sm border-0">
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
        <div className="flex flex-col gap-px">
          <Card className="rounded-none rounded-tr-lg bg-card/80 backdrop-blur-sm border-0">
            <CardHeader>
              <Skeleton className="h-8 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
           <Card className="rounded-none rounded-br-lg bg-card/80 backdrop-blur-sm border-0">
            <CardHeader>
              <Skeleton className="h-8 w-1/2" />
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
