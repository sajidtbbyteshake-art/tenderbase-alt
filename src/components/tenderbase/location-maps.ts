// Map artwork for each location page hero, keyed by location slug.
import unitedKingdom from '@/assets/loc-maps/united-kingdom.jpg';
import england from '@/assets/loc-maps/england.jpg';
import scotland from '@/assets/loc-maps/scotland.jpg';
import wales from '@/assets/loc-maps/wales.jpg';
import northernIreland from '@/assets/loc-maps/northern-ireland.jpg';
import london from '@/assets/loc-maps/london.jpg';
import southEast from '@/assets/loc-maps/south-east.jpg';
import southWest from '@/assets/loc-maps/south-west.jpg';
import eastOfEngland from '@/assets/loc-maps/east-of-england.jpg';
import eastMidlands from '@/assets/loc-maps/east-midlands.jpg';
import westMidlands from '@/assets/loc-maps/west-midlands.jpg';
import yorkshireAndTheHumber from '@/assets/loc-maps/yorkshire-and-the-humber.jpg';
import northWest from '@/assets/loc-maps/north-west.jpg';
import northEast from '@/assets/loc-maps/north-east.jpg';

export const locationMaps: Record<string, string> = {
  'united-kingdom': unitedKingdom,
  england,
  scotland,
  wales,
  'northern-ireland': northernIreland,
  london,
  'south-east': southEast,
  'south-west': southWest,
  'east-of-england': eastOfEngland,
  'east-midlands': eastMidlands,
  'west-midlands': westMidlands,
  'yorkshire-and-the-humber': yorkshireAndTheHumber,
  'north-west': northWest,
  'north-east': northEast,
};
