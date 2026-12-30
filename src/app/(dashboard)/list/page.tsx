"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

import AnimalTable from "@/components/AnimalTable";
import { ListSkeleton } from "@/components/ListSkeleton";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { useAnimals } from "@/hooks/useAnimals";
import { usePagination } from "@/hooks/usePagination";
import { setUrlParams } from "@/lib/urlParams";

type FilterStatus = "todos" | "disponibles" | "adoptados";

const validFilters: FilterStatus[] = ["todos", "disponibles", "adoptados"];

function ListPage() {
  const {
    animals,
    loading,
    error,
    reload,
    handleDeleteAnimal,
    handleUpdateAnimal,
    handleToggleAdopted,
  } = useAnimals();
  const searchParams = useSearchParams();
  const [toggleError, setToggleError] = useState<string | null>(null);

  const rawFilter = searchParams.get("estado");
  const filter: FilterStatus = validFilters.includes(rawFilter as FilterStatus)
    ? (rawFilter as FilterStatus)
    : "todos";

  const setFilter = (value: string) => {
    setUrlParams({ estado: value === "todos" ? null : value, pagina: null });
  };

  const filteredAnimals =
    filter === "adoptados"
      ? animals.filter((a) => a.adopted)
      : filter === "disponibles"
        ? animals.filter((a) => !a.adopted)
        : animals;

  const counts = {
    todos: animals.length,
    disponibles: animals.filter((a) => !a.adopted).length,
    adoptados: animals.filter((a) => a.adopted).length,
  };

  const { currentPage, totalPages, paginatedData, goToPage, itemsPerPage, totalItems } =
    usePagination({ data: filteredAnimals, itemsPerPage: 10 });

  const onToggleAdopted = async (id: string, adopted: boolean, name: string) => {
    setToggleError(null);
    try {
      await handleToggleAdopted(id, adopted);
    } catch {
      setToggleError(`No se ha podido cambiar el estado de ${name}. Inténtalo de nuevo.`);
    }
  };

  return (
    <>
      <div className="mb-8 flex min-h-11 items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-foreground">Animales</h1>
        <Button asChild>
          <Link href="/">Registrar animal</Link>
        </Button>
      </div>

      {loading ? (
        <>
          <div className="mb-6 h-9 w-72 rounded-md bg-muted" />
          <ListSkeleton thumbClassName="h-16 w-16" rows={8} />
        </>
      ) : error ? (
        <div>
          <p role="alert" className="text-base text-destructive">
            No se han podido cargar los animales.
          </p>
          <Button variant="outline" className="mt-4" onClick={reload}>
            Volver a cargar
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <ChoiceGroup
              compact
              hideLegend
              legend="Estado"
              name="estado"
              value={filter}
              onChange={setFilter}
              options={{
                todos: `Todos ${counts.todos}`,
                disponibles: `Disponibles ${counts.disponibles}`,
                adoptados: `Adoptados ${counts.adoptados}`,
              }}
            />
          </div>

          {toggleError && (
            <p role="alert" className="mb-4 text-sm text-destructive">
              {toggleError}
            </p>
          )}

          {filteredAnimals.length === 0 ? (
            <p className="text-base text-muted-foreground">
              {animals.length === 0
                ? "Todavía no hay animales registrados."
                : filter === "adoptados"
                  ? "No hay animales adoptados."
                  : "No hay animales disponibles."}
            </p>
          ) : (
            <>
              <AnimalTable
                animals={paginatedData}
                onDelete={handleDeleteAnimal}
                onUpdate={async (animal) => handleUpdateAnimal(animal.id, animal)}
                onToggleAdopted={(id, adopted) => {
                  const name = animals.find((a) => a.id === id)?.name ?? "el animal";

                  return onToggleAdopted(id, adopted, name);
                }}
              />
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
      )}
    </>
  );
}

export default ListPage;
