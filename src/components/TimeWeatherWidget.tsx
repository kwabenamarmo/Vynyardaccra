import { useState, useEffect } from "react";
import { Clock, Thermometer } from "lucide-react";

const TimeWeatherWidget = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [temperature, setTemperature] = useState<{ celsius: number; fahrenheit: number } | null>(null);
  
  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Fetch weather data for Accra
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Using Open-Meteo API (free, no API key required)
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=5.5560&longitude=-0.1969&current_weather=true'
        );
        const data = await response.json();
        if (data.current_weather) {
          const celsius = Math.round(data.current_weather.temperature);
          const fahrenheit = Math.round((celsius * 9/5) + 32);
          setTemperature({ celsius, fahrenheit });
        }
      } catch (error) {
        console.error('Error fetching weather:', error);
        // Fallback temperature for Accra
        setTemperature({ celsius: 28, fahrenheit: 82 });
      }
    };

    fetchWeather();
    // Refresh weather every 30 minutes
    const weatherInterval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(weatherInterval);
  }, []);

  // Format time for Accra timezone (GMT)
  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    timeZone: 'Africa/Accra',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    timeZone: 'Africa/Accra',
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 py-6 px-8 bg-secondary/5 border-y border-primary/10">
      {/* Time */}
      <div className="flex items-center gap-3">
        <Clock className="w-5 h-5 text-primary" />
        <div className="text-center sm:text-left">
          <p className="text-2xl font-serif text-foreground tracking-wide">{formattedTime}</p>
          <p className="text-xs text-muted-foreground tracking-wider uppercase">{formattedDate}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-12 bg-primary/20" />

      {/* Temperature */}
      <div className="flex items-center gap-3">
        <Thermometer className="w-5 h-5 text-primary" />
        <div className="text-center sm:text-left">
          {temperature ? (
            <>
              <p className="text-2xl font-serif text-foreground tracking-wide">
                {temperature.celsius}°C / {temperature.fahrenheit}°F
              </p>
              <p className="text-xs text-muted-foreground tracking-wider uppercase">Accra, Ghana</p>
            </>
          ) : (
            <>
              <p className="text-2xl font-serif text-foreground tracking-wide">--°C / --°F</p>
              <p className="text-xs text-muted-foreground tracking-wider uppercase">Loading...</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TimeWeatherWidget;
