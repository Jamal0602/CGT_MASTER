export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type TimestampedRecord = {
  id: string;
  created_at: string;
  updated_at: string;
};
