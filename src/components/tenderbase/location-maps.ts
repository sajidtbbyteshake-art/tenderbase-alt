// Map artwork for each location page hero, keyed by location slug.
import unitedKingdom from '@/assets/loc-maps/united-kingdom.svg';
import england from '@/assets/loc-maps/england.svg';
import scotland from '@/assets/loc-maps/scotland.svg';
import wales from '@/assets/loc-maps/wales.svg';
import northernIreland from '@/assets/loc-maps/northern-ireland.svg';
import london from '@/assets/loc-maps/london.svg';
import southEast from '@/assets/loc-maps/south-east.svg';
import southWest from '@/assets/loc-maps/south-west.svg';
import eastOfEngland from '@/assets/loc-maps/east-of-england.svg';
import eastMidlands from '@/assets/loc-maps/east-midlands.svg';
import westMidlands from '@/assets/loc-maps/west-midlands.svg';
import yorkshireAndTheHumber from '@/assets/loc-maps/yorkshire-and-the-humber.svg';
import northWest from '@/assets/loc-maps/north-west.svg';
import northEast from '@/assets/loc-maps/north-east.svg';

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
