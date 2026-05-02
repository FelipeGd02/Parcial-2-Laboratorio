export type SpaceType = 'meeting room' | 'private office' | 'shared desk' | 'creative room';

export interface WorkSpace {
  id: number;
  name: string;
  type: SpaceType;
  capacity: number;
  location: string;
  pricePerHour: number;
  available: boolean;
}

export interface Reservation {
  id: string;
  spaceId: number;
  spaceName: string;
  spaceType: SpaceType;
  location: string;
  hours: number;
  pricePerHour: number;
  total: number;
  createdAt: string;
}

export interface Filters {
  type: SpaceType | 'all';
  availability: 'all' | 'available' | 'unavailable';
}
