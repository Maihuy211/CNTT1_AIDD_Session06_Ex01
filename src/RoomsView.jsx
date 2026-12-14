import {useEffect, useState} from 'react';
import {formatDisplayDate} from './utils/date.js';

export default function RoomsView({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Không thể tải danh sách phòng họp.');
        return data;
      })
      .then((data) => {
        if (!cancelled) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Không thể tải danh sách phòng họp.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const handleDateClick = (event) => {
    try {
      event.currentTarget.showPicker?.();
    } catch {
      // Ignore if browser blocks showPicker
    }
  };

  return (
    <section aria-labelledby="rooms-heading">
      <h1 id="rooms-heading" className="page-title">
        Phòng họp
      </h1>

      <div className="toolbar">
        <label className="date-filter" htmlFor="rooms-date-filter">
          <span className="date-filter-label">Ngày: {formatDisplayDate(selectedDate)}</span>
          <input
            id="rooms-date-filter"
            type="date"
            className="date-native-overlay"
            value={selectedDate}
            onClick={handleDateClick}
            onChange={(event) => {
              if (event.target.value) onDateChange(event.target.value);
            }}
          />
        </label>
      </div>

      {error && (
        <p className="notice notice-error" role="alert">
          {error}
        </p>
      )}

      {loading && rooms.length === 0 ? (
        <p className="state-text">Đang tải danh sách phòng họp...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => (
            <article key={room.id} className="card room-card">
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              <div className="room-slots">
                {room.bookings && room.bookings.length > 0 ? (
                  room.bookings.map((slot) => (
                    <p key={slot.id} className="room-slot">
                      {slot.start_time}–{slot.end_time} đã đặt
                    </p>
                  ))
                ) : (
                  <p className="room-slot room-slot-empty">Còn trống cả ngày</p>
                )}
              </div>
              <div className="card-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onBookRoom(room.id, selectedDate)}
                >
                  Đặt phòng này
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
