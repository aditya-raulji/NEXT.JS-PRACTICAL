let bookings = [
  {
    id: '1',
    hotelId: 1,
    hotelName: 'Grand Hotel',
    guestName: 'John Doe',
    guestEmail: 'john@example.com',
    checkIn: '2024-12-01',
    checkOut: '2024-12-05',
    guests: 2,
    totalPrice: 20000
  }
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ bookings });
  }
  
  if (req.method === 'POST') {
    const { hotelId, hotelName, guestName, guestEmail, checkIn, checkOut, guests, totalPrice } = req.body;
    
    if (!hotelId || !hotelName || !guestName || !guestEmail || !checkIn || !checkOut || !guests || !totalPrice) {
      return res.status(400).json({ error: 'All fields required' });
    }
    
    const newBooking = {
      id: String(bookings.length + 1),
      hotelId,
      hotelName,
      guestName,
      guestEmail,
      checkIn,
      checkOut,
      guests,
      totalPrice
    };
    
    bookings.push(newBooking);
    return res.status(201).json({ booking: newBooking });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}

