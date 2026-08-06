export type BookingSummary = {
  reference?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  country?: string;
  company?: string;
  message?: string;
  pickupLocation: string;
  pickupDate: string;
  pickupTime?: string;
  returnLocation?: string;
  returnDate?: string;
  returnTime?: string;
  vehicleLabel?: string;
  flightNumber?: string;
  locale?: string;
};

export type BookingRequest = Required<
  Pick<
    BookingSummary,
    "reference" | "customerName" | "pickupLocation" | "pickupDate"
  >
> &
  BookingSummary & {
    customerEmail: string;
    customerPhone: string;
    country: string;
    company?: string;
    message?: string;
    locale: string;
    submittedAt: string;
  };
