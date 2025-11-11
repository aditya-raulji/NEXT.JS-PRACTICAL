import { useState } from 'react';

export default function Home() {
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    hotelId: '',
    hotelName: '',
    guestName: '',
    guestEmail: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    totalPrice: ''
  });

  const fetchBookings = async () => {
    const res = await fetch('/api/bookings');
    const data = await res.json();
    setBookings(data.bookings);
  };

  const createBooking = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (data.booking) {
      setFormData({ hotelId: '', hotelName: '', guestName: '', guestEmail: '', checkIn: '', checkOut: '', guests: '', totalPrice: '' });
      fetchBookings();
    }
  };

  const deleteBooking = async (id) => {
    await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    fetchBookings();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Booking API</h1>
      
      <div>
        <h2>Create Booking</h2>
        <form onSubmit={createBooking}>
          <input type="number" placeholder="Hotel ID" value={formData.hotelId} onChange={(e) => setFormData({...formData, hotelId: e.target.value})} required />
          <input type="text" placeholder="Hotel Name" value={formData.hotelName} onChange={(e) => setFormData({...formData, hotelName: e.target.value})} required />
          <input type="text" placeholder="Guest Name" value={formData.guestName} onChange={(e) => setFormData({...formData, guestName: e.target.value})} required />
          <input type="email" placeholder="Email" value={formData.guestEmail} onChange={(e) => setFormData({...formData, guestEmail: e.target.value})} required />
          <input type="date" placeholder="Check-in" value={formData.checkIn} onChange={(e) => setFormData({...formData, checkIn: e.target.value})} required />
          <input type="date" placeholder="Check-out" value={formData.checkOut} onChange={(e) => setFormData({...formData, checkOut: e.target.value})} required />
          <input type="number" placeholder="Guests" value={formData.guests} onChange={(e) => setFormData({...formData, guests: e.target.value})} required />
          <input type="number" placeholder="Total Price" value={formData.totalPrice} onChange={(e) => setFormData({...formData, totalPrice: e.target.value})} required />
          <button type="submit">Create</button>
        </form>
      </div>

      <div>
        <h2>Bookings</h2>
        <button onClick={fetchBookings}>Load Bookings</button>
        {bookings.map(booking => (
          <div key={booking.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <p>ID: {booking.id} - {booking.hotelName}</p>
            <p>Guest: {booking.guestName} ({booking.guestEmail})</p>
            <p>Dates: {booking.checkIn} to {booking.checkOut}</p>
            <p>Price: ₹{booking.totalPrice}</p>
            <button onClick={() => deleteBooking(booking.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
