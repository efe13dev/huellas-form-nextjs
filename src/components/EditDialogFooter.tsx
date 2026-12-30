"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

interface EditDialogFooterProps {
  formId: string;
  deleteQuestion: string;
  deleteLabel: string;
  deleteError: string;
  onDelete: () => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function EditDialogFooter({
  formId,
  deleteQuestion,
  deleteLabel,
  deleteError,
  onDelete,
  onCancel,
  isSubmitting,
}: EditDialogFooterProps) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  if (confirming) {
    return (
      <div className="border-t border-border px-4 py-3 sm:px-6">
        <p className="text-base text-foreground">{deleteQuestion}</p>
        {failed && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {deleteError}
          </p>
        )}
        <div className="mt-4 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            autoFocus
            disabled={deleting}
            onClick={() => {
              setConfirming(false);
              setFailed(false);
            }}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleting}
            onClick={async () => {
              setDeleting(true);
              try {
                await onDelete();
              } catch {
                setFailed(true);
                setDeleting(false);
              }
            }}
          >
            <span className="hidden sm:inline">{deleteLabel}</span>
            <span className="sm:hidden">Eliminar</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-2 border-t border-border px-4 py-3 sm:px-6">
      <Button
        type="button"
        variant="ghost"
        className="-ml-3 px-3"
        onClick={() => setConfirming(true)}
      >
        Eliminar
      </Button>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="hidden sm:inline-flex"
        >
          Cancelar
        </Button>
        <Button type="submit" form={formId} disabled={isSubmitting}>
          {isSubmitting ? "Guardando" : "Guardar cambios"}
        </Button>
      </div>
    </div>
  );
}
