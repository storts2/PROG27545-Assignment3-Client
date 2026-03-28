"use client"

import {Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption} from "@/components/ui/table"
import axios from 'axios';
import {useEffect, useState} from "react";
import Link from "next/link";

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
                    <TableHead>Book Title</TableHead>
                    <TableHead className="text-right">See Details</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {books.map((book: Book) => {
                    return (
                        <TableRow key={book.itemId}>
                            <TableCell>{book.bookTitle}</TableCell>
                            <TableCell className="text-right">
                                <Link href={`/books/${book.itemId}`}>Click Here To See Details</Link>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
      </Table>
    );
}
