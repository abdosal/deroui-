export type Airport = {
  id: string;
  code: string;
  slug: string;
  city: string;
  name: string;
  image: string;
  descriptionKey: string;
  pickupInstructionsKey: string;
  deliveryAvailable: boolean;
  popularVehicleIds: string[];
  faqKeys: string[];
  seo: {
    title: string;
    description: string;
  };
};
