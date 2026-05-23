export interface TrainClass {
  code: string;
  name: string;
  price: number;
  available: number;
  waitlist?: number;
  chance?: number; // percentage chance of confirmation
}

export interface TrainSchedule {
  id: string;
  number: string;
  name: string;
  fromCode: string;
  fromName: string;
  toCode: string;
  toName: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  classes: TrainClass[];
  runningDays: string[];
  type: 'Rajdhani' | 'Shatabdi' | 'Vande Bharat' | 'Superfast' | 'Express';
}

export const REALISTIC_TRAINS: TrainSchedule[] = [
  {
    id: 't1',
    number: '12952',
    name: 'MMCT TEJAS RAJ',
    fromCode: 'NDLS',
    fromName: 'New Delhi',
    toCode: 'MMCT',
    toName: 'Mumbai Central',
    departureTime: '16:55',
    arrivalTime: '08:35',
    duration: '15h 40m',
    runningDays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    type: 'Rajdhani',
    classes: [
      { code: '1A', name: 'First AC', price: 4795, available: 4 },
      { code: '2A', name: 'Second AC', price: 2885, available: 12 },
      { code: '3A', name: 'Third AC', price: 2095, available: 0, waitlist: 45, chance: 78 }
    ]
  },
  {
    id: 't2',
    number: '22222',
    name: 'CSMT RAJDHANI',
    fromCode: 'NZM',
    fromName: 'H Nizamuddin',
    toCode: 'CSMT',
    toName: 'Chhatrapati Shivaji Maharaj Terminus',
    departureTime: '16:55',
    arrivalTime: '11:15',
    duration: '18h 20m',
    runningDays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    type: 'Rajdhani',
    classes: [
      { code: '1A', name: 'First AC', price: 4895, available: 0, waitlist: 2, chance: 95 },
      { code: '2A', name: 'Second AC', price: 2940, available: 25 },
      { code: '3A', name: 'Third AC', price: 2135, available: 142 }
    ]
  },
  {
    id: 't3',
    number: '12910',
    name: 'BDTS GARIBRATH',
    fromCode: 'NZM',
    fromName: 'H Nizamuddin',
    toCode: 'BDTS',
    toName: 'Bandra Terminus',
    departureTime: '16:30',
    arrivalTime: '09:15',
    duration: '16h 45m',
    runningDays: ['W', 'F', 'S'],
    type: 'Superfast',
    classes: [
      { code: '3A', name: 'Third AC', price: 1050, available: 0, waitlist: 210, chance: 42 }
    ]
  },
  {
    id: 't4',
    number: '12904',
    name: 'GOLDEN TEMPLE',
    fromCode: 'NZM',
    fromName: 'H Nizamuddin',
    toCode: 'MMCT',
    toName: 'Mumbai Central',
    departureTime: '07:20',
    arrivalTime: '05:05',
    duration: '21h 45m',
    runningDays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    type: 'Superfast',
    classes: [
      { code: '1A', name: 'First AC', price: 3895, available: 2 },
      { code: '2A', name: 'Second AC', price: 2280, available: 18 },
      { code: '3A', name: 'Third AC', price: 1590, available: 85 },
      { code: 'SL', name: 'Sleeper', price: 610, available: 0, waitlist: 34, chance: 88 }
    ]
  }
];
