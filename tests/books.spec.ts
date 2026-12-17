import { test, expect, APIResponse } from '@playwright/test';
import { Books } from '../service/books'
import { Book } from '../types/types';
import process from 'process';
import { verifyStatusAndReturnJSON } from '../basic_utils';

test('getting all books', async ({request}) => {
    const books = new Books(request);
    
    const response:APIResponse = await books.getBooks();
    const responseData = await verifyStatusAndReturnJSON(response, 200) as Book[];
    
    responseData.forEach((book:Book) => {
        expect(book).toEqual({
            id: expect.any(Number),
            name: expect.any(String),
            type: expect.stringMatching(/^(fiction|non-fiction)$/),
            available: expect.any(Boolean), 
        })
        expect(String(book.id)).toMatch(/^[1-6]$/)
    });
})