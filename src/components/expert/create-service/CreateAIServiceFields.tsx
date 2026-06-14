import { Controller, type Control } from "react-hook-form";

import CategorySelect from "@/components/CategorySelect";
import SkillSelect from "@/components/SkillSelect";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { CreateAIServiceFormValues } from "@/validation/createAIService";
import { FieldError } from "@/components/ui/field";

type CreateAIServiceFieldsProps = {
  control: Control<CreateAIServiceFormValues>;
};

function CreateAIServiceFields({ control }: CreateAIServiceFieldsProps) {
  return (
    <div className="space-y-9">
      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">
          Basic Information
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Service Name
          </label>

          <Controller
            name="serviceName"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Ex: Fine-tuned LLM for Financial Analysis"
                  className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>


        <div className="mt-6 ">
          <CategorySelect<CreateAIServiceFormValues>
            control={control}
            name="selectedCategoryId"
          />
          
        </div>




      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">
          Service Description
        </h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Service Description
          </label>

          <Controller
            name="serviceDescription"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Textarea
                  {...field}
                  rows={6}
                  aria-invalid={fieldState.invalid}
                  placeholder="Describe your service, technical approach, expected outcomes, and what clients will receive..."
                  className="resize-none border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Media</h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-base font-semibold text-zinc-950">
              Service Image
            </label>

            <Controller
              name="serviceImage"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Image URL"
                    className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                  />

                  {fieldState.error && (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          <div className="space-y-2">
            <label className="text-base font-semibold text-zinc-950">
              Video Demo
            </label>

            <Controller
              name="videoDemo"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Video demo URL"
                    className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                  />

                  {fieldState.error && (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>
        </div>
      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Skills</h2>


        <SkillSelect<CreateAIServiceFormValues>
          control={control}
          name="selectedSkillIds"
        />



      </section>

      <div className="border-t" />

      <section>
        <h2 className="mb-5 text-xl font-bold text-zinc-950">Pricing</h2>

        <div className="space-y-2">
          <label className="text-base font-semibold text-zinc-950">
            Service Fee
          </label>

          <Controller
            name="serviceFee"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Input
                  name={field.name}
                  ref={field.ref}
                  type="number"
                  min={0}
                  value={field.value || ""}
                  onBlur={field.onBlur}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value === ""
                        ? 0
                        : Number(event.target.value),
                    )
                  }
                  aria-invalid={fieldState.invalid}
                  placeholder="e.g. 499"
                  className="h-14 border-zinc-200 bg-white text-base text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </section>
    </div>
  );
}

export default CreateAIServiceFields;
