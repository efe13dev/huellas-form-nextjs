"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { AnimalType } from "@/types";

import { EditDialogFooter } from "./EditDialogFooter";
import { AnimalFields, animalSchema, AnimalFormValues } from "./forms/AnimalFields";
import { Dialog } from "./ui/dialog";

interface EditAnimalModalProps {
  animal: AnimalType;
  onClose: () => void;
  onUpdate: (updatedAnimal: AnimalType) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const EditAnimalModal: React.FC<EditAnimalModalProps> = ({
  animal,
  onClose,
  onUpdate,
  onDelete,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);

  const form = useForm<AnimalFormValues>({
    resolver: zodResolver(animalSchema),
    defaultValues: {
      name: animal.name,
      description: animal.description,
      type: animal.type as AnimalFormValues["type"],
      size: animal.size as AnimalFormValues["size"],
      age: animal.age as AnimalFormValues["age"],
      genre: (animal.genre as AnimalFormValues["genre"]) ?? "unknown",
    },
  });

  const photos = Array.isArray(animal.photos) ? animal.photos : [];
  const { isSubmitting } = form.formState;
  const rootError = form.formState.errors.root?.message;

  const onSubmit = async (values: AnimalFormValues) => {
    try {
      await onUpdate({ ...animal, ...values });
      onClose();
    } catch {
      form.setError("root", {
        message: "No se han guardado los cambios. Siguen aquí, inténtalo de nuevo.",
      });
    }
  };

  const photoCount = photos.length;
  const deleteQuestion =
    photoCount === 0
      ? `¿Eliminar a ${animal.name}? No se puede deshacer.`
      : photoCount === 1
        ? `¿Eliminar a ${animal.name} y su foto? No se puede deshacer.`
        : `¿Eliminar a ${animal.name} y sus ${photoCount} fotos? No se puede deshacer.`;

  return (
    <Dialog
      title={animal.name}
      onClose={onClose}
      footer={
        <EditDialogFooter
          formId="edit-animal-form"
          deleteQuestion={deleteQuestion}
          deleteLabel={`Eliminar a ${animal.name}`}
          deleteError={`No se ha podido eliminar a ${animal.name}.`}
          onDelete={() => onDelete(animal.id)}
          onCancel={onClose}
          isSubmitting={isSubmitting}
        />
      }
    >
      <FormProvider {...form}>
        <form id="edit-animal-form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-8 p-4 sm:p-6 lg:grid-cols-2">
            <div>
              {photos.length > 0 ? (
                <>
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-muted">
                    <img
                      key={photos[photoIndex]}
                      src={photos[photoIndex]}
                      alt={`Foto ${photoIndex + 1} de ${animal.name}`}
                      className="h-full w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.hidden = true;
                      }}
                    />
                  </div>
                  {photos.length > 1 && (
                    <div className="mt-2 grid grid-cols-5 gap-2">
                      {photos.map((photo, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setPhotoIndex(i)}
                          aria-label={`Ver foto ${i + 1}`}
                          className={`aspect-square w-full overflow-hidden rounded-md bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            i === photoIndex ? "ring-2 ring-ring ring-offset-2" : ""
                          }`}
                        >
                          <img
                            key={photo}
                            src={photo}
                            alt=""
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.hidden = true;
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-muted">
                  <p className="text-sm text-muted-foreground">Sin fotos</p>
                </div>
              )}
            </div>
            <AnimalFields />
          </div>
          {rootError && (
            <p role="alert" className="px-4 pb-4 text-sm text-destructive sm:px-6">
              {rootError}
            </p>
          )}
        </form>
      </FormProvider>
    </Dialog>
  );
};

export default EditAnimalModal;
