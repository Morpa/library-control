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
import { Modal } from "./components/modal";
import { Button } from "./components/ui/button";

const testData = [
	{
		id: 1,
		title: "The Great Gatsby",
		year: 1925,
	},
	{
		id: 2,
		title: "To Kill a Mockingbird",
		year: 1960,
	},
	{
		id: 3,
		title: "1984",
		year: 1949,
	},
];

export function App() {
	const [modalOpen, setModalOpen] = useState(false);

	return (
		<div className="w-full flex justify-center h-screen bg-gray-100">
			<Modal modalOpen={modalOpen} setModalOpen={setModalOpen} />

			<div className="w-3/4 p-8 bg-white">
				<div className="flex justify-between pb-8">
					<h1 className="text-2xl">Books</h1>
					<Button onClick={() => setModalOpen(true)}>Add book</Button>
				</div>

				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-25">Id</TableHead>
							<TableHead>Title</TableHead>
							<TableHead>Year</TableHead>
							<TableHead>Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{testData.map((book) => (
							<TableRow key={book.id}>
								<TableCell>{book.id}</TableCell>
								<TableCell>{book.title}</TableCell>
								<TableCell>{book.year}</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<EllipsisIcon className="cursor-pointer size-4" />
										</DropdownMenuTrigger>
										<DropdownMenuContent>
											<DropdownMenuItem
												className="cursor-pointer"
												onClick={() => setModalOpen(true)}
											>
												Edit
											</DropdownMenuItem>
											<DropdownMenuItem
												variant="destructive"
												className="cursor-pointer"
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
