import { EllipsisIcon } from "lucide-react";
import { useState } from "react";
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
import type { Book } from "./components/book-form";
import { BookModal } from "./components/book-modal";
import { DeleteBookDialog } from "./components/delete-book-dialog";
import { Button } from "./components/ui/button";

const testData: Book[] = [
	{
		id: 1,
		title: "The Great Gatsby",
		author: "F. Scott Fitzgerald",
		year: 1925,
	},
	{
		id: 2,
		title: "To Kill a Mockingbird",
		author: "Harper Lee",
		year: 1960,
	},
	{
		id: 3,
		title: "1984",
		author: "George Orwell",
		year: 1949,
	},
];

export function App() {
	const [modalOpen, setModalOpen] = useState(false);
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [currentBook, setCurrentBook] = useState<Book | undefined>(undefined);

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

			<div className="w-3/4 p-8 bg-white">
				<div className="flex justify-between pb-8">
					<h1 className="text-2xl">Books</h1>
					<Button
						onClick={() => {
							setModalOpen(true);
							setCurrentBook(undefined);
						}}
					>
						Add book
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
						{testData.map((book) => (
							<TableRow key={book.id}>
								<TableCell>{book.id}</TableCell>
								<TableCell>{book.title}</TableCell>
								<TableCell>{book.author}</TableCell>
								<TableCell>{book.year}</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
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
