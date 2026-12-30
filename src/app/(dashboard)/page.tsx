"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { AnimalFields, animalSchema } from "@/components/forms/AnimalFields";
import { PhotoPicker } from "@/components/PhotoPicker";
import { Button } from "@/components/ui/button";
import { UploadError, uploadToCloudinary } from "@/utils/uploadToCloudinary";

const MAX_FILES = 5;

const formSchema = animalSchema.extend({
  files: z
    .array(z.instanceof(File))
    .min(1, "Añade al menos una foto")
    .max(MAX_FILES, `Máximo ${MAX_FILES} fotos. Quita alguna.`),
});

type FormValues = z.infer<typeof formSchema>;

export default function RegisterAnimalPage() {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      type: undefined,
      genre: "unknown",
      age: undefined,
      size: undefined,
      files: [],
    },
  });

  const { isSubmitting } = form.formState;
  const rootError = form.formState.errors.root?.message;

  const onSubmit = async (values: FormValues) => {
    try {
      const photos = await Promise.all(values.files.map((file) => uploadToCloudinary(file)));

      const response = await fetch("/api/adoption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, files: undefined, photos }),
      });

      if (!response.ok) throw new Error("post failed");

      router.push("/list");
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof UploadError
            ? error.message
            : "No se ha podido registrar. Tus datos siguen aquí, inténtalo de nuevo.",
      });
    }
  };

  return (
    <>
      <div className="mb-8 flex min-h-11 items-center">
        <h1 className="text-2xl font-extrabold text-foreground">Registrar animal</h1>
      </div>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-8 lg:grid-cols-2">
            <Controller
              control={form.control}
              name="files"
              render={({ field, fieldState }) => (
                <PhotoPicker
                  files={field.value}
                  onChange={(f) => form.setValue("files", f, { shouldValidate: true })}
                  ref={field.ref}
                  max={MAX_FILES}
                  label="Fotos"
                  error={fieldState.error?.message}
                />
              )}
            />
            <div>
              <AnimalFields />
              {rootError && (
                <p role="alert" className="mt-6 text-sm text-destructive">
                  {rootError}
                </p>
              )}
              <Button type="submit" disabled={isSubmitting} className="mt-8">
                {isSubmitting ? "Registrando" : "Registrar animal"}
              </Button>
            </div>
          </div>
        </form>
      </FormProvider>
    </>
  );
}
