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
  const { bookingId } = req.query;
  
  const booking = bookings.find(b => b.id === bookingId);
  
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  
  if (req.method === 'GET') {
    return res.status(200).json({ booking });
  }
  
  if (req.method === 'DELETE') {
    const index = bookings.findIndex(b => b.id === bookingId);
    bookings.splice(index, 1);
    return res.status(200).json({ message: 'Deleted' });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}

