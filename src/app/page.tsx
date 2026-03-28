"use client"

import {Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption} from "@/components/ui/table"
import axios from 'axios';
import {useEffect, useState} from "react";
import {Link} from "lucide-react";

export default function Home() {

    type Book = {
        itemId: string,
        isbn: string,
        bookTitle: string,
        pageCount: number,
        available: boolean,
        lateFeeUsd: number
    }

    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        axios.get<Book[]>('http://localhost:8080/api/books/allBooks')
            .then(response => setBooks(response.data))
            .catch(error => console.log(error))
    }, [])

    return (
        <Table>
            <TableCaption>A list of book from the library.</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>isbn</TableHead>
                    <TableHead>Book Title</TableHead>
                    <TableHead className="text-right">Page Count</TableHead>
                    <TableHead className="text-right">Is Available</TableHead>
                    <TableHead className="text-right">Late Fee USD</TableHead>
                    <TableHead className="text-right">See Details</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {books.map((book: Book) => {

                    let isAvailable: string

                    if(book.available) {
                        isAvailable = "Yes"
                    }
                    else {
                        isAvailable = "No"
                    }

                    return (
                        <TableRow key={book.itemId}>
                            <TableCell>{book.isbn}</TableCell>
                            <TableCell>{book.bookTitle}</TableCell>
                            <TableCell className="text-right">{book.pageCount}</TableCell>
                            <TableCell className="text-right">{isAvailable}</TableCell>
                            <TableCell className="text-right">${book.lateFeeUsd}</TableCell>
                            <TableCell className="text-right">
                                <button>
                                    <Link href={`/books/${book.itemId}`}>Details</Link>
                                </button>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
      </Table>
    );
}
