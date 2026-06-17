import { jobPostApi } from "@/services/jobPostApi";
import type { JobPostFilter, SortDirection } from "@/types/jobpost.type";
import { useInfiniteQuery } from "@tanstack/react-query";

//Params là type quy định component được truyền gì vào hook.
//không có page vì page do useInfiniteQuery tự quản => đã có sẵn
type Params = {
  search: string;
  filter: JobPostFilter;
  sortDirection: SortDirection;
  size?: number;
};

export function useInfiniteJobPosts({
  search,
  filter,
  size = 10,
  sortDirection,
}: Params) {
  return useInfiniteQuery({
    queryKey: ["job-posts", search, filter, size, sortDirection], // auto call API
    initialPageParam: 0,

    //Lần 1: pageParam = initialPageParam
    //Lần 2: pageParam = giá trị return từ getNextPageParam lần trước
    //React Query truyền vào object có field tên là pageParam
    queryFn: ({ pageParam }) =>
      jobPostApi.filterPublicJobposts({
        page: pageParam, //pageParam là số trang react muốn lấy => 
        size,
        sortBy: "createAt",
        sortDirection,
        search,
        filter,
      }),
      //{
       // page: pageParam,
       // size: size,
       // sortBy: "createdAt",
       // sortDirection: sortDirection,
       // search: search,
       // filter: filter,
     // }
    getNextPageParam: (lastPage) => {
      if (!lastPage.metaData.hasNext) return undefined;
      return lastPage.metaData.page + 1;
    },
  });
}
