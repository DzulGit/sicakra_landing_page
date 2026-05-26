export interface Package {
  id: string;
  name: string;
  price: number;
  speed: string;
  description?: string;
  features: string[];
  is_popular?: boolean;
  active: boolean;
}

export interface RegistrationForm {
  name: string;
  phone: string;
  email?: string;
  address: string;
  package_id: string;
  notes?: string;
}
