import { test, expect, APIResponse } from '@playwright/test';
import { Books } from '../service/books'
import { Book } from '../types/types';
import process from 'process';

test('getting all books', async ({request}) => {
    if (!(process.env.SOME_USERNAME && process.env.SOME_PASSWORD)) throw new Error(`Env. variables not worked`)
    const books = new Books(request);
    const response:APIResponse = await books.getBooks();
    const status = response.status()
    if (status === 200){
        const responseData = await response.json();
        responseData.forEach((book:Book) => {
            expect(book).toEqual({
                id: expect.any(Number),
                name: expect.any(String),
                type: expect.stringMatching(/^(fiction|non-fiction)$/),
                available: expect.any(Boolean), 
            })
            expect(String(book.id)).toMatch(/^[1-6]$/)
        });
    }else{
        throw new Error(`unexpected status code: ${status}`)
    }
})