import { useEffect, useRef } from "react";

type InfiniteScrollSentineProps = {
  disabled: boolean;
  onIntersect: () => void; // Hàm sẽ chạy khi scroll gần tới cuối danh sách.
};

function InfiniteScrollSentinel({
  disabled = false,
  onIntersect,
}: InfiniteScrollSentineProps) {
  const ref = useRef<HTMLDivElement | null>(null); // Tạo ref trỏ tới thẻ div hoặc null.

  //========Tạo IntersectionObserver==============

  useEffect(() => {
    if (disabled || !ref.current) return;

    const observer = new IntersectionObserver(
      // IntersectionObserver là API của trình duyệt dùng để kiểm tra:
      // một element có đang xuất hiện trong màn hình hoặc gần màn hình không.
      ([entry]) => {
        // Observer trả về một mảng entry.
        // entry chứa thông tin div đó có đang xuất hiện không.
        if (entry.isIntersecting) {
          // Nếu div cuối danh sách xuất hiện hoặc gần xuất hiện thì gọi onIntersect().
          // Ví dụ onIntersect là fetchNextPage thì nó sẽ tự tải trang tiếp theo.
          onIntersect();
        }
      },
      { rootMargin: "200px" }, // Mở rộng vùng quan sát thêm 200px để gọi load sớm hơn.
    );

    observer.observe(ref.current); // Theo dõi div này.

    return () => observer.disconnect(); // Dọn observer khi component unmount hoặc effect chạy lại.
  }, [disabled, onIntersect]);

  return <div ref={ref} className="h-1" />;
  // Div này đặt cuối danh sách. Khi scroll gần tới nó thì gọi load trang tiếp.
}

export default InfiniteScrollSentinel;

// useRef dùng để lấy DOM thật của thẻ <div>.
// useEffect dùng để tạo và dọn IntersectionObserver.
