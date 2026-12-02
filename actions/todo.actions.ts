"use server";

import { ITodo } from "@/interfaces";
import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

// prisma object
const prisma = new PrismaClient();

// Get all todos for logged user
export const getTodoListAction = async ({ userId }: { userId: string | null }) => {
  return await prisma.todo.findMany({
    where: {
      user_id: userId as string,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Add todo
export const createTodoAction = async ({
  title,
  body,
  completed,
  user_id,
}: {
  title: string;
  body?: string | undefined;
  completed: boolean | undefined;
  user_id: string;
}) => {
  await prisma.todo.create({
    data: {
      title: title,
      body: body,
      completed,
      user_id,
    },
  });
  revalidatePath("/");
};

// Update todo
export const updateTodoAction = async ({ id, title, body, completed }: ITodo) => {
  await prisma.todo.update({
    where: { id },
    data: {
      title: title,
      body: body,
      completed: completed,
    },
  });
  revalidatePath("/");
};

// Delete Todo
export const deleteTodoAction = async ({ id }: { id: string }) => {
  await prisma.todo.delete({
    where: {
      id,
    },
  });
  revalidatePath("/");
};
