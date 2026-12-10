import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { dismissToast, selectToasts } from '../ToastSlice';
import './Toaster.css';

const VISIBLE_MS = 3500;

function Toast({ id, message }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissToast(id)), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [dispatch, id]);

  return (
    <div className="toast">
      <span>{message}</span>
      <button
        className="toast-close"
        onClick={() => dispatch(dismissToast(id))}
        aria-label="Dismiss message"
      >
        ×
      </button>
    </div>
  );
}

function Toaster() {
  const toasts = useSelector(selectToasts);

  return (
    <div className="toaster" role="status" aria-atomic="false">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
}

export default Toaster;
