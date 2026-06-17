import { useEffect, useRef } from "react";

type InfiniteScrollSentineProps = {
  disabled: boolean;
  onIntersect: () => void; //hàm sẽ chạy khi scroll gần tới cuối list
};

function InfiniteScrollSentinel({
  disabled = false,
  onIntersect,
}: InfiniteScrollSentineProps) {
  const ref = useRef<HTMLDivElement | null>(null); //tạo biến ref có kiểu dữ liệu là thẻ div hoặc null

  //========Tạo IntersectionObserver==============

  useEffect(() => {
    if (disabled || !ref.current) return;

    const observer = new IntersectionObserver(
      //IntersectionObserver là API của trình duyệt dùng để kiểm tra:
      //Một element có đang xuất hiện trong màn hình hay gần màn hình không? => element ở đây là thẻ div
      ([entry]) => {
        //Observer trả về một mảng các entry.
        //entry chứa thông tin div đó có đang xuất hiện không
        if (entry.isIntersecting) {
          //Nếu div ở cuối list xuất hiện hoặc gần xuất hiện trong màn hình: gọi onIntersect();
          //VD onIntersect(); là fetchNextPage() nó sẽ tự load page tiếp theo
          onIntersect();
        }
      },
      { rootMargin: "200px" }, //Nó làm vùng quan sát rộng hơn 200px. thì khi còn cách div khoảng 200px, nó đã gọi trước rồi.
    );

    observer.observe(ref.current); //Hãy theo dõi cái div này.

    return () => observer.disconnect(); //Cleanup khi component unmount hoặc effect chạy lạ
  }, [disabled, onIntersect]);

  return <div ref={ref} className="h-1" />;
  //div này đặt cuối list. Khi scroll gần tới nó thì gọi load page tiếp.
}

export default InfiniteScrollSentinel;

//useRef dùng để lấy DOM thật của thẻ <div>.
//useEffect dùng để tạo và dọn IntersectionObserver.
