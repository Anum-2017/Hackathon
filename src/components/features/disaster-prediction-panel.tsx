'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { getDisasterPredictions, type DisasterPredictionsOutput } from '@/ai/flows/disaster-prediction-panel';
import { Badge } from '@/components/ui/badge';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';

const locations = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'];

const riskColorMap: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  low: 'default',
  medium: 'secondary',
  high: 'destructive',
  moderate: 'secondary'
};

const getRiskVariant = (risk: string) => {
    const riskLower = risk.toLowerCase();
    for (const key in riskColorMap) {
        if (riskLower.includes(key)) {
            return riskColorMap[key];
        }
    }
    return 'default';
};

const RiskIcon = ({ risk }: { risk: string }) => {
    const riskLower = risk.toLowerCase();
    if (riskLower.includes('flood')) {
      const FloodIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M12 10V22"/><path d="M10 12H5.001c-.53 0-1.012.21-1.378.575a2 2 0 0 0-.622 1.425V18a2 2 0 0 0 2 2h4"/><path d="M14 12h4.999a2 2 0 0 1 2 2v3.999a2 2 0 0 1-1.378 1.878L18 22"/><path d="M17 10a5 5 0 0 0-10 0"/><path d="M17 10a5 5 0 0 1-10 0"/></svg>;
      return <FloodIcon />;
    }
    if (riskLower.includes('heatwave')) {
      const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>;
      return <SunIcon />;
    }
    if (riskLower.includes('pollution')) {
      const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>;
      return <WindIcon />;
    }
    return null;
}


export function DisasterPredictionPanel() {
  const [predictions, setPredictions] = useState<DisasterPredictionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  
  const form = useForm<{ location: string }>({
    defaultValues: {
      location: "",
    },
  });

  const onSubmit = async (data: { location: string }) => {
    setIsLoading(true);
    setError(null);
    setPredictions(null);
    setSelectedLocation(data.location);
    try {
      const result = await getDisasterPredictions({ location: data.location });
      setPredictions(result);
    } catch (e) {
      setError('Failed to fetch predictions. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Disaster Prediction Panel</CardTitle>
        <CardDescription>AI-powered risk assessment for major Pakistani cities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-2 mb-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Select a Location</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a city..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {locations.map((loc) => (
                            <SelectItem key={loc} value={loc}>
                              {loc}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading || !form.getValues('location')}>
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Predict'}
                </Button>
            </form>
        </Form>
        
        {isLoading && (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-2">Analyzing risks for {form.getValues('location')}...</p>
            </div>
        )}

        {error && <p className="text-destructive text-sm">{error}</p>}
        
        {predictions && selectedLocation && (
            <div className="space-y-4">
                 <h3 className="font-semibold">Predictions for {selectedLocation}</h3>
                 <div className="grid gap-4 sm:grid-cols-3">
                    <div className="flex items-center gap-4 rounded-lg border p-4">
                        <RiskIcon risk="flood" />
                        <div>
                            <p className="text-sm font-medium">Flood Risk</p>
                            <Badge variant={getRiskVariant(predictions.floodRisk)}>{predictions.floodRisk}</Badge>
                        </div>
                    </div>
                     <div className="flex items-center gap-4 rounded-lg border p-4">
                        <RiskIcon risk="heatwave" />
                        <div>
                            <p className="text-sm font-medium">Heatwave Risk</p>
                            <Badge variant={getRiskVariant(predictions.heatwaveRisk)}>{predictions.heatwaveRisk}</Badge>
                        </div>
                    </div>
                     <div className="flex items-center gap-4 rounded-lg border p-4">
                        <RiskIcon risk="pollution" />
                        <div>
                            <p className="text-sm font-medium">Air Pollution</p>
                            <Badge variant={getRiskVariant(predictions.airPollutionRisk)}>{predictions.airPollutionRisk}</Badge>
                        </div>
                    </div>
                 </div>
            </div>
        )}

        {!predictions && !isLoading && !error && (
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Select a location and click "Predict" to see the AI-powered risk assessment.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
