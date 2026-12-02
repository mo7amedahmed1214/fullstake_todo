"use client";

import { deleteTodoAction } from "@/actions/todo.actions";
import { Button } from "../ui/button";
import { LoaderCircle, Trash } from "lucide-react";
import { useState } from "react";
import UpdateTodo from "../updateTodo/UpdateTodo";
import { ITodo } from "@/interfaces";

export default function TableActions({ todo }: { todo: ITodo }) {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <UpdateTodo todo={todo} />

      <Button
        onClick={async () => {
          setLoading(true);
          await deleteTodoAction({ id: todo.id });
          setLoading(false);
        }}
        size={"icon"}
        className="bg-red-300 hover:bg-red-500 transition-colors duration-150"
      >
        {loading ? <LoaderCircle className="animate-spin" /> : <Trash />}
      </Button>
    </>
  );
}
