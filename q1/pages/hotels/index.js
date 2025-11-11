import Link from 'next/link';

export default function HotelsList() {
  const hotels = [
    { id: 1, name: 'Grand Hotel', location: 'Mumbai', price: 5000, rating: 4.5 },
    { id: 2, name: 'Luxury Resort', location: 'Goa', price: 8000, rating: 4.8 },
    { id: 3, name: 'Beach View Hotel', location: 'Kerala', price: 3500, rating: 4.2 },
    { id: 4, name: 'Mountain Retreat', location: 'Himachal', price: 6000, rating: 4.7 }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Hotels Listing</h1>
      <div>
        {hotels.map((hotel) => (
          <div key={hotel.id} style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
            <Link href={`/hotels/${hotel.id}`}>
              <h2>{hotel.name}</h2>
            </Link>
            <p>Location: {hotel.location}</p>
            <p>Price: ₹{hotel.price}/night</p>
            <p>Rating: {hotel.rating} ⭐</p>
          </div>
        ))}
      </div>
    </div>
  );
}

