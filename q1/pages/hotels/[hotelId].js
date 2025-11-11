import { useRouter } from 'next/router';
import Link from 'next/link';

export default function HotelDetails() {
  const router = useRouter();
  const { hotelId } = router.query;

  const hotels = {
    1: { id: 1, name: 'Grand Hotel', location: 'Mumbai', price: 5000, rating: 4.5, description: 'Nice hotel in Mumbai' },
    2: { id: 2, name: 'Luxury Resort', location: 'Goa', price: 8000, rating: 4.8, description: 'Beach resort in Goa' },
    3: { id: 3, name: 'Beach View Hotel', location: 'Kerala', price: 3500, rating: 4.2, description: 'Hotel near beach' },
    4: { id: 4, name: 'Mountain Retreat', location: 'Himachal', price: 6000, rating: 4.7, description: 'Mountain view hotel' }
  };

  const hotel = hotels[hotelId];

  if (!hotel) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Hotel not found</h1>
        <Link href="/hotels">Back to Hotels</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <Link href="/hotels">← Back</Link>
      <h1>{hotel.name}</h1>
      <p>Location: {hotel.location}</p>
      <p>Price: ₹{hotel.price}/night</p>
      <p>Rating: {hotel.rating} ⭐</p>
      <p>{hotel.description}</p>
    </div>
  );
}

