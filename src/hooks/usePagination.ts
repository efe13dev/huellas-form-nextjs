"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { setUrlParams } from "@/lib/urlParams";

interface UsePaginationProps<T> {
  data: T[];
  itemsPerPage?: number;
}

export function usePagination<T>({ data, itemsPerPage = 10 }: UsePaginationProps<T>) {
  const searchParams = useSearchParams();

  const totalItems = data.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const raw = Number(searchParams.get("pagina"));
  const currentPage = Number.isInteger(raw) && raw >= 1 ? Math.min(raw, totalPages) : 1;

  const paginatedData = useMemo(
    () => data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage),
    [data, currentPage, itemsPerPage],
  );

  const goToPage = (page: number) => {
    const clamped = Math.min(Math.max(1, page), totalPages);

    setUrlParams({ pagina: clamped === 1 ? null : String(clamped) });
    window.scrollTo(0, 0);
  };

  return { currentPage, totalPages, paginatedData, goToPage, itemsPerPage, totalItems };
}
