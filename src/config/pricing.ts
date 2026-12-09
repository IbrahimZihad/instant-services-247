export type PriceItem = {
  label: string;
  price: string;
  was?: string;
  note?: string;
};

/**
 * Customer-facing electrician rates. Kept in one place so the homepage,
 * services page and any future quote page always show the same prices.
 */
export const PRICE_ITEMS: PriceItem[] = [
  {
    label: "Pre-booked electrician",
    price: "£65 per hour",
    was: "£90",
  },
  {
    label: "Emergency electrician",
    price: "£95",
    was: "£120",
  },
  {
    label: "Central and West London",
    price: "£110",
    was: "£140",
  },
  {
    label: "Weekend pre-booked",
    price: "£105",
    was: "£140",
  },
  {
    label: "Weekend emergency",
    price: "£125",
    was: "£160",
  },
  {
    label: "Night, 12am–8am emergency",
    price: "£140",
    was: "£180",
  },
  {
    label: "Out of hours, 6pm–12am pre-booked",
    price: "£90",
    was: "£120",
  },
  {
    label: "Materials, sockets, switches, ceiling roses etc.",
    price: "£8 each",
    was: "£10",
  },
];
