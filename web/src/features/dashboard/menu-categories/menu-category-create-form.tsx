import { cn } from "cn";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import SubmitBtn from "@/components/submit-btn";
import { handleValidationErrors } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createMenuCategorySchema,
  createMenuCategoryValues,
} from "@/features/dashboard/menu-categories/validations";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import type { CreateMenuCategoryValues } from "@/features/dashboard/menu-categories/types";
import { useCreateCategory } from "@/features/dashboard/menu-categories/useCreateCategory";

export default function CreateMenuCategoryForm({
  className,
}: {
  className?: string;
}) {
  const { data: userData } = useCurrentUser();
  const restaurantId = userData?.user.restaurant?.id;

  const form = useForm<CreateMenuCategoryValues>({
    resolver: zodResolver(createMenuCategorySchema),
    defaultValues: createMenuCategoryValues,
  });

  const { isCreating, createCategory } = useCreateCategory();

  function onSubmit(data: CreateMenuCategoryValues) {
    form.clearErrors();
    if (!restaurantId) {
      form.setError("root.server", {
        message: "A restaurant is required to create a menu category.",
      });
      return;
    }

    createCategory(
      { restaurantId, data },
      {
        onError: (err) =>
          handleValidationErrors<CreateMenuCategoryValues>(form, err),
      },
    );
  }

  return (
    <form
      className={cn("space-y-4", className)}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="name">
                Name <span className="text-destructive">*</span>
              </FieldLabel>
              <Input {...field} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="displayOrder"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="displayOrder">
                DisplayOrder <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                {...field}
                type="number"
                value={field.value ?? ""}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  field.onChange(value === "" ? undefined : Number(value));
                }}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {form.formState.errors.root?.server && (
        <p role="alert" className="text-sm text-destructive">
          {form.formState.errors.root.server.message}
        </p>
      )}

      <SubmitBtn
        title="Create New Category"
        isPending={isCreating}
        pendingTitle="Creating Category..."
      />
    </form>
  );
}
