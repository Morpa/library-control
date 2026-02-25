import type { BookSchema } from "@books/api/schemas";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { EllipsisIcon } from "lucide-react";
import { useState } from "react";
import { BookModal } from "@/components/book-modal";
import { DeleteBookDialog } from "@/components/delete-book-dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "../../components/ui/button";
import { fetchBooks } from "../../data/books";

export const Route = createFileRoute("/books/")({
	component: IndexComponent,
});

function IndexComponent() {
	const [modalOpen, setModalOpen] = useState(false);
	const [currentBook, setCurrentBook] = useState<BookSchema>();
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

	const { data: books } = useQuery<Array<BookSchema>>({
		queryKey: ["books"],
		queryFn: fetchBooks,
		initialData: [],
	});

	return (
		<div className="w-full flex justify-center h-screen bg-gray-100">
			<BookModal
				modalOpen={modalOpen}
				setModalOpen={setModalOpen}
				book={currentBook}
			/>
			{currentBook && (
				<DeleteBookDialog
					open={deleteDialogOpen}
					onOpenChange={setDeleteDialogOpen}
					book={currentBook}
				/>
			)}
			<div className="w-full md:w-3/4 p-8 bg-white">
				<div className="flex justify-between pb-8">
					<h1 className="text-2xl">Books</h1>
					<Button
						onClick={() => {
							setModalOpen(true);
							setCurrentBook(undefined);
						}}
					>
						Add Book
					</Button>
				</div>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-25">Id</TableHead>
							<TableHead>Title</TableHead>
							<TableHead>Author</TableHead>
							<TableHead>Year</TableHead>
							<TableHead>Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{books.map((book) => (
							<TableRow key={book.id}>
								<TableCell className="font-medium">{book.id}</TableCell>
								<TableCell>
									<Link
										to="/books/$bookId"
										params={{ bookId: book.id.toString() }}
									>
										{book.title}
									</Link>
								</TableCell>
								<TableCell>{book.author}</TableCell>
								<TableCell>{book.year}</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger>
											<EllipsisIcon className="cursor-pointer size-4" />
										</DropdownMenuTrigger>
										<DropdownMenuContent>
											<DropdownMenuItem
												className="cursor-pointer"
												onClick={() => {
													setModalOpen(true);
													setCurrentBook(book);
												}}
											>
												Edit
											</DropdownMenuItem>
											<DropdownMenuItem
												variant="destructive"
												className="cursor-pointer"
												onClick={() => {
													setDeleteDialogOpen(true);
													setCurrentBook(book);
												}}
											>
												Delete
											</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
