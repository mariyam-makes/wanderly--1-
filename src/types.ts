export interface Attraction {
  id: string;
  name: string;
  description: string;
  estimatedTime: string;
  image: string;
  cost: number;
}

export interface WeatherDay {
  day: string;
  temp: number;
  condition: string;
}

export interface WeatherInfo {
  temperature: number;
  condition: string;
  season: string;
  forecast: WeatherDay[];
}

export interface CostBreakdown {
  flights: number;
  hotels: number;
  food: number;
  transportation: number;
  activities: number;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  rating: number;
  startingPrice: number;
  duration: string;
  includedServices: string[];
  heroImage: string;
  description: string;
  bestTimeToVisit: string;
  travelTips: string[];
  travelStyle: 'Family' | 'Solo' | 'Adventure' | 'Luxury' | 'Beach' | 'Mountains';
  topAttractions: Attraction[];
  weather: WeatherInfo;
  costBreakdown: CostBreakdown;
  coordinates: { lat: number; lng: number };
}

export interface RoomType {
  id: string;
  name: string;
  capacity: number;
  price: number;
  features: string[];
  image: string;
}

export interface HotelReview {
  id: string;
  userName: string;
  userImage: string;
  country: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Hotel {
  id: string;
  name: string;
  rating: number;
  starRating: number;
  address: string;
  description: string;
  heroImage: string;
  gallery: string[];
  pricePerNight: number;
  amenities: string[];
  roomTypes: RoomType[];
  reviews: HotelReview[];
  coordinates: { lat: number; lng: number };
}

export interface UserReview {
  id: string;
  name: string;
  country: string;
  rating: number;
  review: string;
  userImage: string;
}

export interface DayPlan {
  day: number;
  title: string;
  activities: {
    time: string;
    title: string;
    description: string;
    cost: number;
    location: string;
  }[];
}

export interface PlannerOutput {
  dayByDay: DayPlan[];
  recommendations: {
    attractions: string[];
    hotels: string[];
    restaurants: string[];
  };
  budgetEstimate: CostBreakdown & { totalCost: number };
}

export interface BookingHistoryItem {
  id: string;
  type: 'Hotel' | 'Trip';
  name: string;
  date: string;
  amount: number;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

export interface SavedDestination {
  id: string;
  name: string;
  country: string;
  price: number;
  image: string;
}
