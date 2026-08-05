import { ForecastResponse, PlanningRecommendations, ActivityScore } from '../types/weather';

export function generatePlanningRecommendations(forecast: ForecastResponse): PlanningRecommendations {
  const current = forecast.current;
  const daily = forecast.daily;
  const hourly = forecast.hourly;

  const currentTemp = current.temperature_2m;
  const apparentTemp = current.apparent_temperature;
  const precip = current.precipitation;
  const weatherCode = current.weather_code;
  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;
  const maxWindGust = current.wind_gusts_10m;

  // Rain probability today
  const maxRainProb = daily?.precipitation_probability_max?.[0] ?? 0;
  const rainSum = daily?.precipitation_sum?.[0] ?? 0;
  const uvMax = daily?.uv_index_max?.[0] ?? 0;

  // 1. Umbrella Recommendation
  let umbrellaNeeded = false;
  let umbrellaLevel: 'High' | 'Moderate' | 'Low' | 'None' = 'None';
  let umbrellaMsg = 'No rain expected today. Leave the umbrella at home!';

  if (precip > 0.5 || rainSum > 2 || maxRainProb > 60 || [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    umbrellaNeeded = true;
    umbrellaLevel = 'High';
    umbrellaMsg = `High chance of rain (${maxRainProb}% max chance, ${rainSum.toFixed(1)}mm expected). Carry an umbrella or rain coat!`;
  } else if (maxRainProb > 30 || precip > 0 || rainSum > 0.2) {
    umbrellaNeeded = true;
    umbrellaLevel = 'Moderate';
    umbrellaMsg = `Light drizzle or passing showers possible (${maxRainProb}% chance). A compact umbrella is recommended.`;
  } else if (maxRainProb > 15) {
    umbrellaNeeded = false;
    umbrellaLevel = 'Low';
    umbrellaMsg = `Slight 15-25% chance of light showers later today. Umbrella optional.`;
  }

  // 2. Sun & UV Protection
  let sunNeeded = false;
  let uvLevelName: 'Extreme' | 'Very High' | 'High' | 'Moderate' | 'Low' = 'Low';
  let sunMsg = 'UV level is minimal today. No special sun gear needed.';

  if (uvMax >= 11) {
    sunNeeded = true;
    uvLevelName = 'Extreme';
    sunMsg = `Extreme UV index of ${uvMax}! Apply SPF 50+ sunscreen, wear UV sunglasses, a wide-brim hat, and stay in shade 10 AM - 4 PM.`;
  } else if (uvMax >= 8) {
    sunNeeded = true;
    uvLevelName = 'Very High';
    sunMsg = `Very High UV index (${uvMax}). Wear sunscreen SPF 30+, sunglasses, and protective clothing when outdoors.`;
  } else if (uvMax >= 6) {
    sunNeeded = true;
    uvLevelName = 'High';
    sunMsg = `High UV index (${uvMax}). Sunscreen SPF 30 & sunglasses recommended between 11 AM and 3 PM.`;
  } else if (uvMax >= 3) {
    sunNeeded = true;
    uvLevelName = 'Moderate';
    sunMsg = `Moderate UV level (${uvMax}). Consider sunglasses or light sunscreen if spending prolonged time outdoors.`;
  }

  // 3. Clothing & Layering
  let clothingCategory: 'Heavy Winter Gear' | 'Jacket & Layers' | 'Light Sweater' | 'Comfortable Casual' | 'Light & Breathable' = 'Comfortable Casual';
  let clothingMsg = '';
  let items: string[] = [];

  if (apparentTemp < 0) {
    clothingCategory = 'Heavy Winter Gear';
    clothingMsg = `Freezing conditions (Feels like ${Math.round(apparentTemp)}°C). Wear thermal base layers, heavy insulated coat, gloves, beanie, and scarf.`;
    items = ['Heavy Puffer Coat', 'Thermal Innerwear', 'Insulated Gloves', 'Woolen Scarf & Beanie'];
  } else if (apparentTemp < 10) {
    clothingCategory = 'Jacket & Layers';
    clothingMsg = `Chilly weather (Feels like ${Math.round(apparentTemp)}°C). A warm winter coat or layered sweater and jacket will keep you cozy.`;
    items = ['Warm Coat / Jacket', 'Knit Sweater', 'Long Pants', 'Warm Socks'];
  } else if (apparentTemp < 18) {
    clothingCategory = 'Light Sweater';
    clothingMsg = `Cool weather (Feels like ${Math.round(apparentTemp)}°C). A light hoodie, fleece jacket, or cardigan over jeans is ideal.`;
    items = ['Fleece / Windbreaker', 'Long Sleeve Shirt', 'Jeans / Chinos', 'Closed Shoes'];
  } else if (apparentTemp < 26) {
    clothingCategory = 'Comfortable Casual';
    clothingMsg = `Pleasant temperature (Feels like ${Math.round(apparentTemp)}°C). T-shirt with light trousers or shorts will feel great.`;
    items = ['Cotton T-Shirt', 'Shorts or Light Pants', 'Comfortable Sneakers', 'Sunglasses'];
  } else {
    clothingCategory = 'Light & Breathable';
    clothingMsg = `Warm/hot conditions (Feels like ${Math.round(apparentTemp)}°C). Wear loose, light-colored breathable fabrics like linen or moisture-wicking gear.`;
    items = ['Light Linen / Moisture-wicking Top', 'Shorts', 'Sunglasses & Cap', 'Breathable Footwear'];
  }

  // 4. Hydration Recommendation
  let hydrationMsg = 'Maintain standard daily water intake (2 Liters / 8 glasses).';
  let litersRecommended = '2.0 Liters';

  if (apparentTemp > 30 || humidity > 75) {
    hydrationMsg = `High heat & humidity index. Drink extra water with electrolytes to prevent dehydration during activities.`;
    litersRecommended = '3.5 Liters+';
  } else if (apparentTemp > 24) {
    hydrationMsg = `Warm weather today. Keep a refillable water bottle handy when outside.`;
    litersRecommended = '2.5 Liters';
  }

  // 5. Driving & Commute
  let drivingStatus: 'Clear' | 'Caution' | 'Hazardous' = 'Clear';
  let drivingMsg = 'Road visibility and wind conditions are good for driving.';

  if ([45, 48].includes(weatherCode)) {
    drivingStatus = 'Caution';
    drivingMsg = 'Dense fog alert! Use low-beam headlights and maintain extra braking distance.';
  } else if ([65, 75, 82, 95, 96, 99].includes(weatherCode) || maxWindGust > 50) {
    drivingStatus = 'Hazardous';
    drivingMsg = `Strong winds (${Math.round(maxWindGust)} km/h gusts) or heavy precipitation. Drive cautiously and watch for wet roads.`;
  } else if (rainSum > 5 || precip > 1) {
    drivingStatus = 'Caution';
    drivingMsg = 'Slippery wet road surfaces. Keep safe following distance while commuting.';
  }

  // 6. Outdoor Activity Suitability Ratings
  const activities: ActivityScore[] = [];

  // Running / Jogging
  let runScore = 9;
  let runReason = 'Great weather for a run!';
  if (apparentTemp > 30 || apparentTemp < 2) runScore -= 3;
  if (rainSum > 3 || precip > 1) runScore -= 4;
  if (windSpeed > 30) runScore -= 2;
  if (uvMax > 8) runScore -= 1;
  runScore = Math.max(1, Math.min(10, runScore));
  
  activities.push({
    name: 'Running & Outdoor Fitness',
    icon: 'Activity',
    score: runScore,
    rating: runScore >= 8 ? 'Excellent' : runScore >= 6 ? 'Good' : runScore >= 4 ? 'Moderate' : 'Unfavorable',
    reason: runScore >= 8 
      ? 'Mild temperatures and clear conditions are ideal for outdoor workouts.' 
      : (rainSum > 1 ? 'Rain expected; consider indoor gym or treadmill.' : 'Temperature or wind may cause discomfort.'),
    bestHours: '07:00 AM - 10:00 AM'
  });

  // Cycling
  let cycleScore = 8;
  if (windSpeed > 25 || maxWindGust > 35) cycleScore -= 4;
  if (rainSum > 2) cycleScore -= 4;
  if (apparentTemp < 5 || apparentTemp > 32) cycleScore -= 2;
  cycleScore = Math.max(1, Math.min(10, cycleScore));

  activities.push({
    name: 'Cycling & Commuting',
    icon: 'Bike',
    score: cycleScore,
    rating: cycleScore >= 8 ? 'Excellent' : cycleScore >= 6 ? 'Good' : cycleScore >= 4 ? 'Moderate' : 'Unfavorable',
    reason: windSpeed > 25 ? 'High wind resistance and gusts will challenge cyclists.' : (rainSum > 1 ? 'Wet road surfaces reduce tire traction.' : 'Favorable wind and road conditions.'),
    bestHours: '08:00 AM - 11:00 AM'
  });

  // Outdoor Dining / Picnic
  let diningScore = 8;
  if (rainSum > 0.5 || precip > 0.2) diningScore -= 5;
  if (apparentTemp < 15 || apparentTemp > 31) diningScore -= 3;
  if (windSpeed > 20) diningScore -= 2;
  diningScore = Math.max(1, Math.min(10, diningScore));

  activities.push({
    name: 'Outdoor Dining & Parks',
    icon: 'Utensils',
    score: diningScore,
    rating: diningScore >= 8 ? 'Excellent' : diningScore >= 6 ? 'Good' : diningScore >= 4 ? 'Moderate' : 'Unfavorable',
    reason: diningScore >= 8 ? 'Comfortable breeze and clear skies for alfresco dining.' : 'Weather conditions favor indoor dining today.',
    bestHours: '12:00 PM - 03:00 PM'
  });

  // Photography & Sightseeing
  let photoScore = 8;
  if (weatherCode === 0 || weatherCode === 1 || weatherCode === 2) photoScore += 1;
  if (weatherCode === 3) photoScore -= 1; // overcast
  if (rainSum > 5) photoScore -= 4;
  photoScore = Math.max(1, Math.min(10, photoScore));

  activities.push({
    name: 'Sightseeing & Photography',
    icon: 'Camera',
    score: photoScore,
    rating: photoScore >= 8 ? 'Excellent' : photoScore >= 6 ? 'Good' : photoScore >= 4 ? 'Moderate' : 'Unfavorable',
    reason: weatherCode <= 2 ? 'Crisp daylight and atmospheric cloud balance for stunning shots.' : 'Overcast or rainy conditions limit natural light contrast.',
    bestHours: '05:00 PM - 07:00 PM (Golden Hour)'
  });

  // Calculate best outdoor time window from hourly forecast
  let bestWindow = '09:00 AM - 12:00 PM';
  if (hourly && hourly.time && hourly.time.length >= 24) {
    // Find hours with lowest precipitation probability & pleasant temperatures
    let bestStartHour = 9;
    let lowestPenalty = 999;

    for (let i = 6; i <= 18; i++) {
      const temp = hourly.temperature_2m[i] ?? 20;
      const precipProb = hourly.precipitation_probability?.[i] ?? 0;
      const uv = hourly.uv_index?.[i] ?? 0;
      const wind = hourly.wind_speed_10m?.[i] ?? 0;

      // Penalty formula
      const penalty = precipProb * 2 + Math.abs(temp - 22) * 1.5 + (uv > 8 ? 15 : 0) + wind * 0.5;
      if (penalty < lowestPenalty) {
        lowestPenalty = penalty;
        bestStartHour = i;
      }
    }

    const startFormatted = `${String(bestStartHour).padStart(2, '0')}:00`;
    const endFormatted = `${String(Math.min(23, bestStartHour + 3)).padStart(2, '0')}:00`;
    bestWindow = `${startFormatted} - ${endFormatted}`;
  }

  return {
    umbrella: {
      needed: umbrellaNeeded,
      level: umbrellaLevel,
      message: umbrellaMsg,
    },
    sunProtection: {
      needed: sunNeeded,
      uvMax,
      level: uvLevelName,
      message: sunMsg,
    },
    clothing: {
      category: clothingCategory,
      message: clothingMsg,
      items,
    },
    hydration: {
      message: hydrationMsg,
      litersRecommended,
    },
    drivingCondition: {
      status: drivingStatus,
      message: drivingMsg,
    },
    activities,
    bestOutdoorWindow: bestWindow,
  };
}
