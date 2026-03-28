"use client"

import {Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent,} from "@/components/ui/card"
import {useParams} from "next/navigation";
import {useEffect, useState} from "react";
import axios from "axios";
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

    const params = useParams();
    const id = params.id
    const [book, setBook] = useState<Book>();

    useEffect(() => {
        axios.get<Book>(`http://localhost:8080/api/books/${id}`)
            .then(response => setBook(response.data))
            .catch(error => console.log(error))
    }, [id])

    if(!book) {
        return (
            <p>Loading book content...</p>
        )
    }
    else {
        return (
            <>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle>Book Content</CardTitle>
                        <CardDescription>The details of the book</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Book Title: {book.bookTitle}</p>
                        <p>isbn: {book.isbn}</p>
                        <p>Page Count: {book.pageCount}</p>
                        <p>Late Fee: {book.lateFeeUsd}</p>
                        <p>Item ID: {book.itemId}</p>
                        <p>Is Available: {book.available ? "Yes" : "No"}</p>
                    </CardContent>
                </Card>
                <Link className="m-4 flex items-center justify-center" href={`/`}>Click Me To Go Back</Link>
            </>
        )
    }
}