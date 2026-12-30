"use client";

import { Controller, useFormContext } from "react-hook-form";
import { z } from "zod";

import { ChoiceGroup } from "@/components/ui/choice-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { newsTypeLabels } from "@/lib/labels";

export const newsSchema = (titleMax: number, contentMax: number) =>
  z.object({
    title: z
      .string()
      .min(2, "Escribe el título, con 2 letras como mínimo")
      .max(titleMax, `Máximo ${titleMax} caracteres`),
    content: z
      .string()
      .min(2, "Escribe el contenido, con 2 letras como mínimo")
      .max(contentMax, `Máximo ${contentMax} caracteres`),
    type: z.string(),
  });

export interface NewsFormValues {
  title: string;
  content: string;
  type: string;
}

export function NewsFields({ titleMax, contentMax }: { titleMax: number; contentMax: number }) {
  const {
    control,
    register,
    watch,
    formState: { errors },
  } = useFormContext<NewsFormValues>();

  const title = watch("title");
  const content = watch("content");

  return (
    <div className="space-y-6">
      <Field
        label="Título"
        error={errors.title?.message}
        counter={`${title?.length ?? 0}/${titleMax}`}
      >
        {(props) => <Input {...register("title")} {...props} />}
      </Field>

      <Controller
        control={control}
        name="type"
        render={({ field, fieldState }) => (
          <ChoiceGroup
            legend="Tipo"
            name={field.name}
            options={newsTypeLabels}
            value={field.value ?? "none"}
            onChange={field.onChange}
            ref={field.ref}
            error={fieldState.error?.message}
          />
        )}
      />

      <Field
        label="Contenido"
        error={errors.content?.message}
        counter={`${content?.length ?? 0}/${contentMax}`}
      >
        {(props) => <Textarea rows={6} {...register("content")} {...props} />}
      </Field>
    </div>
  );
}
