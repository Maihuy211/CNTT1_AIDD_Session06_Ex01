import {useEffect, useState} from 'react';
import {CURRENT_USER, DEFAULT_BOOKING_DATE, formatDisplayDate} from './utils/date.js';

const empty = {
  roomId: '1',
  owner: CURRENT_USER,
  title: '',
  date: DEFAULT_BOOKING_DATE,
  startTime: '09:00',
  endTime: '10:00',
};

export default function BookingForm({rooms: providedRooms = null, prefill = null}) {
  const [fetchedRooms, setFetchedRooms] = useState([]);
  const rooms = providedRooms && providedRooms.length > 0 ? providedRooms : fetchedRooms;
  const [form, setForm] = useState(() => ({
    ...empty,
    roomId: prefill?.roomId ? String(prefill.roomId) : empty.roomId,
    date: prefill?.date || empty.date,
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (providedRooms && providedRooms.length > 0) return;
    let cancelled = false;
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled) setFetchedRooms(data);
      })
      .catch(() => {
        if (!cancelled) {
          setMessage('Không thể tải danh sách phòng họp.');
          setIsError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [providedRooms]);

  useEffect(() => {
    if (!prefill) return;
    setForm((current) => ({
      ...current,
      roomId: prefill.roomId ? String(prefill.roomId) : current.roomId,
      date: prefill.date || current.date,
    }));
    setMessage('');
    setIsError(false);
  }, [prefill]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const handleDateClick = (event) => {
    try {
      event.currentTarget.showPicker?.();
    } catch {
      // Ignore if browser blocks showPicker
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setMessage('');
    setIsError(false);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage('Đã đặt phòng');
        setIsError(false);
        setForm((current) => ({...current, title: ''}));
      } else {
        setMessage(result.error || 'Thông tin chưa hợp lệ');
        setIsError(true);
      }
    } catch {
      setMessage('Không thể kết nối máy chủ');
      setIsError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="booking-heading">
      <h1 id="booking-heading" className="page-title">
        Đặt phòng
      </h1>

      <form className="card form-card" onSubmit={submit}>
        <div className="form-field">
          <label htmlFor="booking-room" className="form-label">
            Phòng
          </label>
          <select id="booking-room" className="form-control" {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={String(room.id)}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="booking-title" className="form-label">
            Nội dung
          </label>
          <input
            id="booking-title"
            type="text"
            className="form-control"
            placeholder="Nhập nội dung cuộc họp"
            {...field('title')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="booking-date" className="form-label">
            Ngày
          </label>
          <div className="date-input-box">
            <span className={`date-input-display${form.date ? '' : ' date-input-placeholder'}`}>
              {form.date ? formatDisplayDate(form.date) : 'Chọn ngày'}
            </span>
            <svg
              className="date-input-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <input
              id="booking-date"
              type="date"
              className="date-native-overlay"
              value={form.date}
              onClick={handleDateClick}
              onChange={(event) => setForm({...form, date: event.target.value})}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="booking-start" className="form-label">
              Từ
            </label>
            <input id="booking-start" type="time" className="form-control" {...field('startTime')} />
          </div>

          <div className="form-field">
            <label htmlFor="booking-end" className="form-label">
              Đến
            </label>
            <input id="booking-end" type="time" className="form-control" {...field('endTime')} />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Đang đặt phòng...' : 'Đặt phòng'}
          </button>
        </div>

        {message && (
          <p
            className={`notice ${isError ? 'notice-error' : 'notice-success'}`}
            role={isError ? 'alert' : 'status'}
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
