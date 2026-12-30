"use client";

import { Controller, useFormContext } from "react-hook-form";
import { z } from "zod";

import { ChoiceGroup } from "@/components/ui/choice-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ageLabels, genderLabels, sizeLabels, typeLabels } from "@/lib/labels";

export const animalSchema = z.object({
  name: z
    .string()
    .min(2, "Escribe el nombre, con 2 letras como mínimo")
    .max(50, "Máximo 50 caracteres"),
  description: z
    .string()
    .min(2, "Escribe la descripción, con 2 letras como mínimo")
    .max(500, "Máximo 500 caracteres"),
  type: z.enum(["dog", "cat", "other"], { message: "Elige el tipo" }),
  genre: z.enum(["male", "female", "unknown"], { message: "Elige el sexo" }),
  age: z.enum(["puppy", "young", "adult", "senior"], { message: "Elige la edad" }),
  size: z.enum(["small", "medium", "big"], { message: "Elige el tamaño" }),
});

export type AnimalFormValues = z.infer<typeof animalSchema>;

export function AnimalFields() {
  const {
    control,
    register,
    watch,
    formState: { errors },
  } = useFormContext<AnimalFormValues>();

  const description = watch("description");

  const radio = (
    name: "type" | "genre" | "age" | "size",
    legend: string,
    options: Record<string, string>,
  ) => (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <ChoiceGroup
          legend={legend}
          name={field.name}
          options={options}
          value={field.value ?? ""}
          onChange={field.onChange}
          ref={field.ref}
          error={fieldState.error?.message}
        />
      )}
    />
  );

  return (
    <div className="space-y-6">
      <Field label="Nombre" error={errors.name?.message}>
        {(props) => <Input {...register("name")} {...props} />}
      </Field>

      {radio("type", "Tipo", typeLabels)}
      {radio("genre", "Sexo", genderLabels)}
      {radio("age", "Edad", ageLabels)}
      {radio("size", "Tamaño", sizeLabels)}

      <Field
        label="Descripción"
        error={errors.description?.message}
        counter={`${description?.length ?? 0}/500`}
      >
        {(props) => (
          <Textarea
            rows={4}
            placeholder="Carácter, historia y si convive con otros animales"
            {...register("description")}
            {...props}
          />
        )}
      </Field>
    </div>
  );
}
