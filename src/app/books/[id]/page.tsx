"use client"

import {Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent,} from "@/components/ui/card"
import {useParams} from "next/navigation";
import {useEffect, useState} from "react";
import axios from "axios";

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

    return (

    )
}