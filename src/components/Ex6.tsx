import { useState, useRef, useEffect } from "react";
import "./Modal.css";
export default function Ex6() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="app">
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button className="btn-open" onClick={() => setIsOpen(true)}>Mở Modal</button>
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Đăng nhập</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
            />
            <button className="btn-close" onClick={() => setIsOpen(false)}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
