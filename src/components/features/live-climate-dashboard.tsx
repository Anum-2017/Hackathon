import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Thermometer, Wind, Sun, CloudRain, CloudFog } from 'lucide-react';

const weatherData = {
  temperature: 34,
  humidity: 70,
  aqi: 178,
  condition: 'Hazy',
};

const getAQIInfo = (aqi: number) => {
  if (aqi <= 50) return { level: 'Good', color: 'text-green-500' };
  if (aqi <= 100) return { level: 'Moderate', color: 'text-yellow-500' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'text-orange-500' };
  if (aqi <= 200) return { level: 'Unhealthy', color: 'text-red-500' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: 'text-purple-500' };
  return { level: 'Hazardous', color: 'text-maroon-500' };
};

const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
        case 'sunny': return <Sun className="h-6 w-6 text-yellow-500" />;
        case 'rainy': return <CloudRain className="h-6 w-6 text-blue-500" />;
        case 'smog': return <CloudFog className="h-6 w-6 text-slate-500" />;
        case 'hazy': return <CloudFog className="h-6 w-6 text-slate-400" />;
        default: return <Sun className="h-6 w-6 text-yellow-500" />;
    }
}

export function LiveClimateDashboard() {
  const aqiInfo = getAQIInfo(weatherData.aqi);

  return (
    <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Live Climate Dashboard: Karachi</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{weatherData.temperature}°C</div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                        {getWeatherIcon(weatherData.condition)}
                        {weatherData.condition}
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{weatherData.humidity}%</div>
                    <p className="text-xs text-muted-foreground">in the air</p>
                </CardContent>
            </Card>
            <Card className="col-span-1 sm:col-span-2">
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Air Quality Index (AQI)</CardTitle>
                    <Wind className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{weatherData.aqi}</div>
                    <p className={`text-xs font-semibold ${aqiInfo.color}`}>
                        {aqiInfo.level}
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
