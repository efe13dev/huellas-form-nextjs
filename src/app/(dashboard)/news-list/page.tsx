"use client";

import Link from "next/link";

import { ListSkeleton } from "@/components/ListSkeleton";
import NewsTable from "@/components/NewsTable";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import { useNews } from "@/hooks/useNews";
import { usePagination } from "@/hooks/usePagination";

function NewsListPage() {
  const { news, loading, error, reload, handleDeleteNews, handleUpdateNews } = useNews();

  const {
    currentPage,
    totalPages,
    paginatedData: paginatedNews,
    goToPage,
    itemsPerPage,
    totalItems,
  } = usePagination({ data: news, itemsPerPage: 10 });

  return (
    <>
      <div className="mb-8 flex min-h-11 items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-foreground">Noticias</h1>
        <Button asChild>
          <Link href="/news">Publicar noticia</Link>
        </Button>
      </div>

      {loading ? (
        <ListSkeleton thumbClassName="aspect-[4/3] w-24" rows={6} />
      ) : error ? (
        <div>
          <p role="alert" className="text-base text-destructive">
            No se han podido cargar las noticias.
          </p>
          <Button variant="outline" className="mt-4" onClick={reload}>
            Volver a cargar
          </Button>
        </div>
      ) : news.length === 0 ? (
        <p className="text-base text-muted-foreground">Todavía no hay noticias.</p>
      ) : (
        <>
          <NewsTable news={paginatedNews} onDelete={handleDeleteNews} onUpdate={handleUpdateNews} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            itemsPerPage={itemsPerPage}
            totalItems={totalItems}
          />
        </>
      )}
    </>
  );
}

export default NewsListPage;
