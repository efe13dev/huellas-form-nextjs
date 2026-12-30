"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { NewsType } from "@/types";

import { EditDialogFooter } from "./EditDialogFooter";
import { NewsFields, NewsFormValues, newsSchema } from "./forms/NewsFields";
import { Dialog } from "./ui/dialog";

import { normalizeNewsType } from "@/lib/labels";

interface EditNewsModalProps {
  news: NewsType;
  onClose: () => void;
  onUpdate: (id: string, updatedFields: Partial<NewsType>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const TITLE_MAX = 100;
const CONTENT_MAX = 5000;
const editSchema = newsSchema(TITLE_MAX, CONTENT_MAX);

type EditNewsValues = z.infer<typeof editSchema>;

const EditNewsModal: React.FC<EditNewsModalProps> = ({ news, onClose, onUpdate, onDelete }) => {
  const form = useForm<EditNewsValues>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      title: news.title,
      content: news.content,
      type: normalizeNewsType(news.type),
    },
  });

  const { isSubmitting } = form.formState;
  const rootError = form.formState.errors.root?.message;

  const onSubmit = async (values: NewsFormValues) => {
    try {
      await onUpdate(news.id, {
        title: values.title,
        content: values.content,
        type: values.type === "none" ? "" : values.type,
      });
      onClose();
    } catch {
      form.setError("root", {
        message: "No se han guardado los cambios. Siguen aquí, inténtalo de nuevo.",
      });
    }
  };

  return (
    <Dialog
      title="Editar noticia"
      onClose={onClose}
      footer={
        <EditDialogFooter
          formId="edit-news-form"
          deleteQuestion="¿Eliminar esta noticia? No se puede deshacer."
          deleteLabel="Eliminar noticia"
          deleteError="No se ha podido eliminar la noticia."
          onDelete={() => onDelete(news.id)}
          onCancel={onClose}
          isSubmitting={isSubmitting}
        />
      }
    >
      <FormProvider {...form}>
        <form id="edit-news-form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-8 p-4 sm:p-6 lg:grid-cols-2">
            <div>
              {news.image ? (
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-muted">
                  <img
                    key={news.image}
                    src={news.image}
                    alt={news.title}
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-muted">
                  <p className="text-sm text-muted-foreground">Sin imagen</p>
                </div>
              )}
              <p className="mt-2 text-sm text-muted-foreground">La imagen no se puede cambiar.</p>
            </div>
            <NewsFields titleMax={TITLE_MAX} contentMax={CONTENT_MAX} />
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

export default EditNewsModal;
