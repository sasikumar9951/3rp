export interface Review {
  id: string;
  rating: number;
  comment: string;
  customerImage: string | null;
  customerName: string;
  profession: string;
  show: boolean;
  createdAt: Date;
  updatedAt: Date;
}
