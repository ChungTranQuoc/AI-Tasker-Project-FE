import { useEffect, useState } from "react"


export function useDebouncedValue<T>(value: T, delay = 400): T{
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  //. setTimeout chỉ hẹn chạy 1 lần duy nhất => không tự lặp lại
  // khác với setInterval là tự động callback hàm tự động render lại sau bao nhiêu s

  useEffect(() => {
    //window.setTimeout: hẹn giờ chạy một đoạn code sau một khoảng thời gian.
    const timeoutId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
}
// Lần 1:
// effect chạy → tạo timeout 1 → lưu cleanup 1

// Lần 2 khi value đổi:
// cleanup 1 chạy → hủy timeout 1
// effect mới chạy → tạo timeout 2 → lưu cleanup 2

// Lần 3 khi value đổi tiếp:
// cleanup 2 chạy → hủy timeout 2
// effect mới chạy → tạo timeout 3