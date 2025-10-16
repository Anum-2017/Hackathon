import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { TriangleAlert } from 'lucide-react';

const alerts = [
  {
    city: 'Karachi',
    title: 'High Heatwave Warning',
    description: 'Temperatures may exceed 42°C. Stay hydrated and avoid direct sunlight between 11 AM and 4 PM.',
  },
  {
    city: 'Lahore',
    title: 'Severe Smog Alert',
    description: 'AQI has reached hazardous levels. It is advised to wear N95 masks outdoors and use air purifiers.',
  },
    {
    city: 'Northern Areas',
    title: 'Flash Flood Watch',
    description: 'Heavy rainfall is expected in hilly areas. Be cautious of landslides and rising water levels in rivers.',
  },
];

export function GeoBasedAlerts() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Regional Alerts</CardTitle>
        <CardDescription>Live warnings and safety messages.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert, index) => (
          <Alert key={index} variant="destructive">
            <TriangleAlert className="h-4 w-4" />
            <AlertTitle>{alert.city}: {alert.title}</AlertTitle>
            <AlertDescription>{alert.description}</AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}
