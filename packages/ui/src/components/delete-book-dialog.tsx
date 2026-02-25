import { useMutation } from "@tanstack/react-query";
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
import { queryClient } from "@/main";
import { deleteBook } from "../data/books";
import type { Book } from "./book-form";

interface DeleteBookDialogProps {
	book: Book;
	onOpenChange: (open: boolean) => void;
	open: boolean;
}

export function DeleteBookDialog({ book, ...props }: DeleteBookDialogProps) {
	const deleteBookMutation = useMutation({
		mutationFn: deleteBook,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["books"] });
			props.onOpenChange(false);
		},
	});

	const handleDelete = () => {
		// biome-ignore lint/style/noNonNullAssertion: <for simplicity, we know the book will always have an id.>
		deleteBookMutation.mutateAsync(book.id!);
	};

	return (
		<AlertDialog {...props}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
					<AlertDialogDescription>
						This action cannot be undone. This will permanently delete{" "}
						<span className="font-bold">{book.title}</span> from your library.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
