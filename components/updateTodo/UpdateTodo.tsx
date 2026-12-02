"use client";

import { LoaderCircle, Pen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Textarea } from "../ui/textarea";
import { createTodoAction, updateTodoAction } from "@/actions/todo.actions";
import { Switch } from "../ui/switch";
import { useState } from "react";
import { ITodo } from "@/interfaces";

// Zod
const formSchema = z.object({
  title: z
    .string()
    .min(5, " title must be at least 5 characters.")
    .max(32, " title must be at most 32 characters."),
  completed: z.boolean().optional(),

  body: z.string().max(100, "Body must be at most 100 characters.").optional(),
});

export default function UpdateTodo({ todo }: { todo: ITodo }) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  // Form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: todo.title,
      body: todo.body || "",
      completed: todo.completed,
    },
  });

  //   Submit
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);

      await updateTodoAction({
        id: todo.id,
        title: values.title,
        completed: values.completed ?? false,
        body: values.body as string,
      });
      form.reset({
        title: values.title,
        body: values.body,
        completed: values.completed,
      });

      setOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size={"icon"}
          className="bg-blue-300 hover:bg-blue-500 transition-colors duration-150"
        >
          <Pen />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>

          <DialogDescription> You Can Edit this Todo .</DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-7">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="todo-title">Todo Title</FieldLabel>

                  <Input
                    {...field}
                    id="todo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Go to gym"
                    autoComplete="off"
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="body"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="todo-body">Body</FieldLabel>

                  <Textarea
                    {...field}
                    id="todo-body"
                    aria-invalid={fieldState.invalid}
                    placeholder="Describe what you need to get done..."
                    rows={4}
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="completed"
              control={form.control}
              render={({ field }) => (
                <Field orientation="horizontal">
                  <div className="flex-1">
                    <FieldLabel htmlFor="todo-completed">Completed</FieldLabel>
                    <p className="text-sm text-muted-foreground">Mark this todo as completed.</p>
                  </div>

                  <Switch
                    id="todo-completed"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </Field>
              )}
            />
          </div>
          <DialogFooter>
            <Button type="submit">
              {loading ? <LoaderCircle className="animate-spin" /> : "Edit Todo"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
