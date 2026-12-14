import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';
import {DEFAULT_ROOMS_DATE} from './utils/date.js';

const NAV_ITEMS = [
  {id: 'booking', label: 'Đặt phòng', hash: '#dat-phong'},
  {id: 'rooms', label: 'Phòng họp', hash: '#phong-hop'},
  {id: 'my-bookings', label: 'Lịch của tôi', hash: '#lich-cua-toi'},
];

function getInitialTab() {
  const hash = window.location.hash.toLowerCase();
  const pathname = window.location.pathname.toLowerCase();
  if (hash === '#phong-hop' || hash === '#rooms' || pathname === '/rooms') return 'rooms';
  if (hash === '#lich-cua-toi' || hash === '#my-bookings' || pathname === '/my-bookings') return 'my-bookings';
  return 'booking';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [rooms, setRooms] = useState([]);
  const [roomsDate, setRoomsDate] = useState(DEFAULT_ROOMS_DATE);
  const [bookingPrefill, setBookingPrefill] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/rooms')
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => {
        if (!cancelled && Array.isArray(data)) setRooms(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(getInitialTab());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const navigate = (tabId, {clearPrefill = false} = {}) => {
    const target = NAV_ITEMS.find((item) => item.id === tabId) || NAV_ITEMS[0];
    if (clearPrefill) setBookingPrefill(null);
    setActiveTab(target.id);
    if (window.location.hash !== target.hash) {
      window.history.pushState(null, '', target.hash);
    }
  };

  const handleBookRoom = (roomId, date) => {
    setBookingPrefill({roomId: String(roomId), date, nonce: Date.now()});
    navigate('booking');
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="container header-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="top-nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  className={`nav-link${isActive ? ' nav-link-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(item.id, {clearPrefill: item.id === 'booking'});
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="container main-content">
        {activeTab === 'booking' && <BookingForm rooms={rooms} prefill={bookingPrefill} />}
        {activeTab === 'rooms' && (
          <RoomsView
            selectedDate={roomsDate}
            onDateChange={setRoomsDate}
            onBookRoom={handleBookRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
