import type { BookSchema } from "@books/api/schemas";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { BookForm } from "./book-form";

export function BookModal({
	modalOpen,
	setModalOpen,
	book,
}: {
	modalOpen: boolean;
	setModalOpen: (open: boolean) => void;
	book?: BookSchema;
}) {
	return (
		<Dialog open={modalOpen} onOpenChange={setModalOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{book ? "Edit Book" : "Add Book"}</DialogTitle>
					<DialogDescription>
						A form for adding/editing a book.
					</DialogDescription>
					<BookForm book={book} onOpenChange={setModalOpen} />
				</DialogHeader>
			</DialogContent>
		</Dialog>
	);
}
