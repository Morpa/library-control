import type { BookSchema } from "@books/api/schemas";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteBook } from "@/data/books";
import { queryClient } from "@/main";

interface DeleteBookDialogProps {
	book: BookSchema;
	onOpenChange: (open: boolean) => void;
	open: boolean;
}

export function DeleteBookDialog({ book, ...props }: DeleteBookDialogProps) {
	const deleteBookMutation = useMutation({
		mutationFn: deleteBook,
		onSuccess: () => {
			toast.success("Book has been deleted successfully!");
			queryClient.invalidateQueries({ queryKey: ["books"] });
		},
		onError: () => {
			toast.error("Oops, something went wrong");
		},
	});

	const handleClick = () => {
		// biome-ignore lint/style/noNonNullAssertion: <we know that book.id will always be defined.>
		deleteBookMutation.mutate(book.id!);
	};

	return (
		<AlertDialog {...props}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Confirm delete</AlertDialogTitle>
					<AlertDialogDescription>
						This will permanently delete
						<span className="font-bold">{book.title}</span>
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction onClick={handleClick}>Confirm</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
