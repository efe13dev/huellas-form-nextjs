"use client";
import { useState, useEffect, useCallback } from "react";

import { AnimalType } from "@/types";

import { fetchAnimals, deleteAnimal, updateAnimal } from "../app/services/animalService";
import { deleteImageFromCloudinary } from "../app/services/cloudinaryService";

import extractIdFromUrl from "@/utils/extractIdFromUrl";

export function useAnimals() {
  const [animals, setAnimals] = useState<AnimalType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    setError(false);
    fetchAnimals()
      .then((result) => setAnimals(Array.isArray(result) ? result : result ? [result] : []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => load(), [load]);

  const handleDeleteAnimal = useCallback(async (id: string): Promise<void> => {
    const animalData = await fetchAnimals(id);
    const animal = Array.isArray(animalData) ? animalData[0] : animalData;
    const photos: string[] = Array.isArray(animal?.photos)
      ? animal.photos
      : JSON.parse(typeof animal?.photos === "string" ? animal.photos : "[]");

    await Promise.all(photos.map((photo) => deleteImageFromCloudinary(extractIdFromUrl(photo))));

    await deleteAnimal(id);
    setAnimals((prevAnimals) => prevAnimals.filter((animal) => animal.id !== id));
  }, []);

  const handleUpdateAnimal = useCallback(async (id: string, updatedFields: Partial<AnimalType>) => {
    await updateAnimal(id, updatedFields);
    setAnimals((prevAnimals) =>
      prevAnimals.map((animal) => (animal.id === id ? { ...animal, ...updatedFields } : animal)),
    );
  }, []);

  const handleToggleAdopted = useCallback(async (id: string, adopted: boolean) => {
    setAnimals((prev) => prev.map((a) => (a.id === id ? { ...a, adopted } : a)));

    try {
      const response = await fetch("/api/adoption", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, adopted }),
      });

      if (!response.ok) throw new Error("toggle failed");
    } catch (error) {
      setAnimals((prev) => prev.map((a) => (a.id === id ? { ...a, adopted: !adopted } : a)));
      throw error;
    }
  }, []);

  return {
    animals,
    loading,
    error,
    reload: load,
    handleDeleteAnimal,
    handleUpdateAnimal,
    handleToggleAdopted,
  };
}
