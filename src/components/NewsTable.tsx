import React, { useState } from "react";

import { NewsType } from "@/types";

import EditNewsModal from "./EditNewsModal";
import { Thumb } from "./Thumb";

import { normalizeNewsType, newsTypeLabels } from "@/lib/labels";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });

const typeLabel = (type?: string | null) => {
  const key = normalizeNewsType(type);

  return key === "none" ? "" : newsTypeLabels[key];
};

interface NewsTableProps {
  news: NewsType[];
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, updatedFields: Partial<NewsType>) => Promise<void>;
}

const NewsTable: React.FC<NewsTableProps> = ({ news, onDelete, onUpdate }) => {
  const [editingArticle, setEditingArticle] = useState<NewsType | null>(null);

  const handleDelete = async (id: string) => {
    await onDelete(id);
    setEditingArticle(null);
  };

  return (
    <>
      {editingArticle && (
        <EditNewsModal
          news={editingArticle}
          onClose={() => setEditingArticle(null)}
          onUpdate={onUpdate}
          onDelete={handleDelete}
        />
      )}

      <table className="w-full table-fixed text-left text-base">
        <thead>
          <tr className="border-b border-border">
            <th className="py-2 pr-4 text-sm font-medium text-muted-foreground">Noticia</th>
            <th className="hidden w-28 px-4 py-2 text-sm font-medium text-muted-foreground md:table-cell">
              Tipo
            </th>
            <th className="hidden w-32 py-2 pl-4 text-right text-sm font-medium text-muted-foreground md:table-cell">
              Fecha
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {news.map((article) => (
            <tr
              key={article.id}
              onClick={() => setEditingArticle(article)}
              className="cursor-pointer transition-colors hover:bg-muted"
            >
              <td className="py-2 pr-4">
                <div className="flex items-center gap-3">
                  <Thumb src={article.image} className="aspect-[4/3] w-24" />
                  <div className="min-w-0">
                    <button
                      type="button"
                      className="rounded-sm text-left font-bold text-foreground [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {article.title}
                    </button>
                    <p className="truncate text-sm text-muted-foreground">{article.content}</p>
                    <p className="text-sm text-muted-foreground md:hidden">
                      {[typeLabel(article.type), formatDate(article.date)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                </div>
              </td>
              <td className="hidden px-4 py-2 text-muted-foreground md:table-cell">
                {typeLabel(article.type)}
              </td>
              <td className="hidden py-2 pl-4 text-right text-base tabular-nums text-muted-foreground md:table-cell">
                {formatDate(article.date)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default NewsTable;
