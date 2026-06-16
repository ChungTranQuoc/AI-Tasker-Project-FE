import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Code2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { proposalApi } from "@/services/proposalApi";
import {
  createProposalSchema,
  type CreateProposalFormValues,
} from "@/validation/createProposal";

function CreateProposal() {
  const { jobPostId } = useParams(); // lấy jobPostId từ URL để gửi kèm khi tạo proposal

  const parsedJobPostId = Number(jobPostId);
  const isValidJobPostId =
    Number.isInteger(parsedJobPostId) && parsedJobPostId > 0;

  const form = useForm<CreateProposalFormValues>({
    resolver: zodResolver(createProposalSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      summary: "",
      technologies: "",
      detailContent: "",
      priceToUnlock: 0,
    },
  });

  const createProposalMutation = useMutation({
    mutationFn: (values: CreateProposalFormValues) =>
      proposalApi.createProposal(parsedJobPostId, values),
    onSuccess: () => {
      toast.success("Submit proposal successfully");
      form.reset();
    },
    onError: () => {
      toast.error("Submit proposal failed");
    },
  });

  const onSubmit = (values: CreateProposalFormValues) => {
    if (!isValidJobPostId) {
      toast.error("Job post is invalid");
      return;
    }

    createProposalMutation.mutate(values);
  };

  return (
    <div className="flex min-h-[calc(100vh-145px)] w-full items-start justify-center bg-zinc-100 px-4 py-2">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border bg-white shadow-sm"
      >
        <div className="relative border-b bg-white px-6 py-3 text-center">
          <div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-950">
                Send Proposal
              </h1>

              <p className="mx-auto mt-1.5 max-w-lg text-sm leading-5 text-zinc-700">
                Submit your proposal for this job. Explain your solution,
                technologies, and unlock price.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 px-6 py-3">
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Proposal Title</FieldLabel>

                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your proposal title"
                  className="h-9 border-zinc-200 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="summary"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Summary</FieldLabel>

                <Textarea
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="Briefly summarize your solution"
                  className="min-h-16 resize-none border-zinc-200 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="technologies"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Technologies</FieldLabel>

                <InputGroup className="h-9 rounded-md border-zinc-200 bg-white">
                  <InputGroupAddon>
                    <Code2 className="size-4" />
                  </InputGroupAddon>

                  <InputGroupInput
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="React, Spring Boot, OpenAI API, PostgreSQL"
                    className="text-sm text-zinc-950 placeholder:text-zinc-400"
                  />
                </InputGroup>

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="detailContent"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Detail Content</FieldLabel>

                <Textarea
                  {...field}
                  rows={2}
                  aria-invalid={fieldState.invalid}
                  placeholder="Describe your approach, implementation plan, timeline, and relevant experience"
                  className="min-h-16 resize-none border-zinc-200 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus-visible:ring-emerald-600"
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="priceToUnlock"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Price To Unlock</FieldLabel>

                <InputGroup className="h-9 max-w-xs rounded-md border-zinc-200 bg-white">
                  <InputGroupAddon>
                    <span className="font-bold text-zinc-950">$</span>
                  </InputGroupAddon>

                  <InputGroupInput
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
                    placeholder="0"
                    className="text-sm text-zinc-950 placeholder:text-zinc-400 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                </InputGroup>

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>

        <div className="flex justify-end gap-3 border-t bg-white px-6 py-2.5">
          <Button type="button" variant="ghost">
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={createProposalMutation.isPending}
            className="gap-2 bg-slate-950 text-white hover:bg-slate-900"
          >
            {createProposalMutation.isPending
              ? "Submitting..."
              : "Submit Proposal"}
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateProposal;
