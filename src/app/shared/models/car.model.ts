export enum CarStatus {
  Available = 'В наявності',
  Reserved = 'Заброньовано',
  Sold = 'Продано',
}

export interface CarSpecs {
  engine: string;
  transmission: string;
  fuelType: string;
}

export interface Car {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  releaseDate: Date;
  status: CarStatus;
  tags: string[];
  specs?: CarSpecs;
  isDiscount?: boolean;
  isFeatured?: boolean;
}
