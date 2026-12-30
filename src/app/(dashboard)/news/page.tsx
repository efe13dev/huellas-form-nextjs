"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { NewsFields, newsSchema } from "@/components/forms/NewsFields";
import { PhotoPicker } from "@/components/PhotoPicker";
import { Button } from "@/components/ui/button";
import { createNews } from "@/app/services/newsService";
import { UploadError, uploadToCloudinary } from "@/utils/uploadToCloudinary";

const TITLE_MAX = 65;
const CONTENT_MAX = 1000;

const formSchema = newsSchema(TITLE_MAX, CONTENT_MAX).extend({
  files: z.array(z.instanceof(File)).min(1, "Añade una imagen").max(1),
});

type FormValues = z.infer<typeof formSchema>;

export default function NewsPage() {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", content: "", type: "none", files: [] },
  });

  const { isSubmitting } = form.formState;
  const rootError = form.formState.errors.root?.message;

  const onSubmit = async (values: FormValues) => {
    try {
      const image = await uploadToCloudinary(values.files[0]);

      await createNews({
        title: values.title,
        content: values.content,
        type: values.type === "none" ? undefined : values.type,
        image,
      });

      router.push("/news-list");
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof UploadError
            ? error.message
            : "No se ha podido publicar. Tus datos siguen aquí, inténtalo de nuevo.",
      });
    }
  };

  return (
    <>
      <div className="mb-8 flex min-h-11 items-center">
        <h1 className="text-2xl font-extrabold text-foreground">Publicar noticia</h1>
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
                  max={1}
                  label="Imagen"
                  error={fieldState.error?.message}
                />
              )}
            />
            <div>
              <NewsFields titleMax={TITLE_MAX} contentMax={CONTENT_MAX} />
              {rootError && (
                <p role="alert" className="mt-6 text-sm text-destructive">
                  {rootError}
                </p>
              )}
              <Button type="submit" disabled={isSubmitting} className="mt-8">
                {isSubmitting ? "Publicando" : "Publicar noticia"}
              </Button>
            </div>
          </div>
        </form>
      </FormProvider>
    </>
  );
}
