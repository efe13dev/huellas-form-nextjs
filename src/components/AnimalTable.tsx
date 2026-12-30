import React, { useState } from "react";

import { AnimalType } from "@/types";

import EditAnimalModal from "./EditAnimalModal";
import { Thumb } from "./Thumb";
import AdoptedToggle from "./animals/AdoptedToggle";

import { ageLabels, genderLabels, sizeLabels, typeLabels } from "@/lib/labels";

interface AnimalTableProps {
  animals: AnimalType[];
  onDelete: (id: string) => Promise<void>;
  onUpdate: (animal: AnimalType) => Promise<void>;
  onToggleAdopted: (id: string, adopted: boolean) => Promise<void>;
}

const sentence = (line: string) => line.charAt(0).toUpperCase() + line.slice(1).toLowerCase();

const mobileLines = (animal: AnimalType) => {
  const line1 = [
    typeLabels[animal.type] ?? animal.type,
    animal.genre && animal.genre !== "unknown" ? genderLabels[animal.genre] : null,
  ]
    .filter(Boolean)
    .join(", ");
  const line2 = [ageLabels[animal.age] ?? animal.age, sizeLabels[animal.size] ?? animal.size]
    .filter(Boolean)
    .join(", ");

  return [line1, line2].filter(Boolean).map(sentence);
};

const AnimalTable: React.FC<AnimalTableProps> = ({
  animals,
  onDelete,
  onUpdate,
  onToggleAdopted,
}) => {
  const [editingAnimal, setEditingAnimal] = useState<AnimalType | null>(null);

  const handleDelete = async (id: string) => {
    await onDelete(id);
    setEditingAnimal(null);
  };

  return (
    <>
      {editingAnimal && (
        <EditAnimalModal
          animal={editingAnimal}
          onClose={() => setEditingAnimal(null)}
          onUpdate={onUpdate}
          onDelete={handleDelete}
        />
      )}

      <table className="w-full table-fixed text-left text-base">
        <thead>
          <tr className="border-b border-border">
            <th className="py-2 pr-4 text-sm font-medium text-muted-foreground">Nombre</th>
            <th className="hidden w-28 px-4 py-2 text-sm font-medium text-muted-foreground lg:table-cell">
              Tipo
            </th>
            <th className="hidden w-28 px-4 py-2 text-sm font-medium text-muted-foreground lg:table-cell">
              Sexo
            </th>
            <th className="hidden w-28 px-4 py-2 text-sm font-medium text-muted-foreground lg:table-cell">
              Edad
            </th>
            <th className="hidden w-28 px-4 py-2 text-sm font-medium text-muted-foreground lg:table-cell">
              Tamaño
            </th>
            <th className="w-20 py-2 pl-4 text-right text-sm font-medium text-muted-foreground sm:w-36 sm:text-left">
              Estado
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {animals.map((animal) => (
            <tr
              key={animal.id}
              onClick={() => setEditingAnimal(animal)}
              className="cursor-pointer transition-colors hover:bg-muted"
            >
              <td className="py-2 pr-4">
                <div className="flex items-center gap-3">
                  <Thumb src={animal.photos?.[0]} className="h-16 w-16" />
                  <div className="min-w-0">
                    <button
                      type="button"
                      className="rounded-sm text-left font-bold text-foreground [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {animal.name}
                    </button>
                    <div className="text-sm text-muted-foreground lg:hidden">
                      {mobileLines(animal).map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </td>
              <td className="hidden px-4 py-2 text-muted-foreground lg:table-cell">
                {typeLabels[animal.type] ?? animal.type}
              </td>
              <td className="hidden px-4 py-2 text-muted-foreground lg:table-cell">
                {genderLabels[animal.genre] ?? "Desconocido"}
              </td>
              <td className="hidden px-4 py-2 text-muted-foreground lg:table-cell">
                {ageLabels[animal.age] ?? animal.age}
              </td>
              <td className="hidden px-4 py-2 text-muted-foreground lg:table-cell">
                {sizeLabels[animal.size] ?? animal.size}
              </td>
              <td className="py-2 pl-4">
                <div className="flex justify-end sm:justify-start">
                  <AdoptedToggle
                    adopted={animal.adopted}
                    name={animal.name}
                    onChange={(adopted) => onToggleAdopted(animal.id, adopted)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default AnimalTable;
