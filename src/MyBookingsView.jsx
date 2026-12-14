import {useEffect, useState} from 'react';
import {CURRENT_USER, formatDisplayDate} from './utils/date.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(null);
  const [pendingCancel, setPendingCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = async (signal) => {
    const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`, {signal});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Không thể tải danh sách lịch đặt phòng.');
    return data;
  };

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    loadBookings(controller.signal)
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Không thể tải danh sách lịch đặt phòng.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!pendingCancel) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !cancelling) {
        setPendingCancel(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingCancel, cancelling]);

  const confirmCancel = async () => {
    if (!pendingCancel || cancelling) return;
    setCancelling(true);
    setNotice(null);

    try {
      const response = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setNotice({type: 'error', text: result.error || 'Không thể hủy lịch đặt phòng.'});
      } else {
        setBookings((current) =>
          current.map((item) =>
            item.id === pendingCancel.id ? {...item, status: result.booking?.status || 'cancelled'} : item,
          ),
        );
        setNotice({type: 'success', text: 'Đã hủy lịch đặt phòng.'});
      }
      setPendingCancel(null);
    } catch {
      setNotice({type: 'error', text: 'Không thể kết nối máy chủ.'});
      setPendingCancel(null);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section aria-labelledby="my-bookings-heading">
      <h1 id="my-bookings-heading" className="page-title">
        Lịch của tôi
      </h1>

      {notice && (
        <p
          className={`notice ${notice.type === 'error' ? 'notice-error' : 'notice-success'}`}
          role={notice.type === 'error' ? 'alert' : 'status'}
        >
          {notice.text}
        </p>
      )}

      {error && (
        <p className="notice notice-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="state-text">Đang tải lịch đặt phòng...</p>
      ) : bookings.length === 0 ? (
        <p className="state-text">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card booking-card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-datetime">
                  {formatDisplayDate(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>
                <div className="badge-row">
                  <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-active'}`}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => setPendingCancel(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div
          className="modal-backdrop"
          onClick={() => {
            if (!cancelling) setPendingCancel(null);
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc muốn hủy lịch &ldquo;{pendingCancel.title}&rdquo; tại {pendingCancel.room_name} (
              {formatDisplayDate(pendingCancel.date)} · {pendingCancel.start_time}–{pendingCancel.end_time}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setPendingCancel(null)}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={confirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
