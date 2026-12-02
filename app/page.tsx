import { getTodoListAction } from "@/actions/todo.actions";
import AddTodo from "@/components/addtodo/AddTodo";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import { TodoTable } from "@/components/todoTable/TodoTable";
import { ModeToggle } from "@/components/ui/ModeToggle";
import { Show, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

export default async function Home() {
  // get user Information from clerk
  const { userId } = await auth();

  const todos = await getTodoListAction({ userId });

  return (
    <div className="flex flex-col flex-1 items-center space-y-8 bg-zinc-50 font-sans dark:bg-black p-5 ">
      <div className=" w-3/4 px-2 flex justify-between items-center">
        {/* add component */}
        <AddTodo userId={userId} />

        <div className="flex gap-5">
          <ModeToggle />
          <Show when="signed-in">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </Show>
        </div>
      </div>

      {/* handle if no todos */}
      {todos.length === 0 ? (
        <p className="text-2xl">No Todos created...create one now!</p>
      ) : (
        <Suspense fallback={<TableSkeleton />}>
          <TodoTable todos={todos} />
        </Suspense>
      )}
    </div>
  );
}
