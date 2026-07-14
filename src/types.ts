export interface Wish {
  id: string;
  name: string;
  message: string;
  status: 'hadir' | 'tidak_hadir' | 'ragu';
  timestamp: string;
}

export interface RSVP {
  name: string;
  status: 'hadir' | 'tidak_hadir' | 'ragu';
  guestsCount: number;
  message?: string;
}
