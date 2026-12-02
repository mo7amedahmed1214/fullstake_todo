import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ITodo } from "@/interfaces";
import TableActions from "../tableActions/TableActions";

export function TodoTable({ todos }: { todos: ITodo[] }) {
  return (
    <Table className="w-3/4 mx-auto">
      <TableHeader>
        <TableRow className="text-2xl">
          <TableHead>Title</TableHead>
          <TableHead>Body</TableHead>
          <TableHead className="text-center">Completed</TableHead>
          <TableHead className="text-center">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="space-y-5">
        {todos.map((todo) => (
          <TableRow key={todo.id}>
            <TableCell className="font-medium ">{todo.title}</TableCell>
            <TableCell>{todo.body}</TableCell>
            <TableCell>
              <p
                className={` px-2 py-1 text-center text-xl rounded-full ${todo.completed!! ? "bg-green-300" : "bg-amber-500"}`}
              >
                {" "}
                {todo.completed!! ? "Completed" : "Uncompleted"}
              </p>
            </TableCell>

            <TableCell className="flex justify-center items-center gap-4">
              <TableActions todo={todo} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
