"use client";
import { useCallback, useEffect, useState } from "react";

import { NewsType } from "@/types";

import { deleteImageFromCloudinary } from "@/app/services/cloudinaryService";
import {
  deleteNews as deleteNewsService,
  fetchNews as fetchNewsService,
  updateNews as updateNewsService,
} from "@/app/services/newsService";
import extractIdFromUrl from "@/utils/extractIdFromUrl";

export const useNews = () => {
  const [news, setNews] = useState<NewsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    setError(false);
    fetchNewsService()
      .then((result) => setNews(Array.isArray(result) ? result : result ? [result] : []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => load(), [load]);

  const handleUpdateNews = async (id: string, updatedFields: Partial<NewsType>) => {
    await updateNewsService(id, updatedFields);
    setNews((prevNews) =>
      prevNews.map((newsItem) =>
        newsItem.id === id ? { ...newsItem, ...updatedFields } : newsItem,
      ),
    );
  };

  const handleDeleteNews = useCallback(async (id: string) => {
    const newsData = await fetchNewsService(id);
    const newsItem = Array.isArray(newsData) ? newsData[0] : newsData;

    if (newsItem?.image) {
      try {
        await deleteImageFromCloudinary(extractIdFromUrl(newsItem.image));
      } catch (imageError) {
        console.error("Error al eliminar imagen de Cloudinary:", imageError);
      }
    }

    await deleteNewsService(id);
    setNews((prevNews) => prevNews.filter((item) => item.id !== id));
  }, []);

  return {
    news,
    loading,
    error,
    reload: load,
    handleUpdateNews,
    handleDeleteNews,
  };
};
