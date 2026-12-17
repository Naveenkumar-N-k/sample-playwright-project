import { APIResponse } from "@playwright/test"

export const api_base_url = 'https://simple-books-api.click'
export const ui_base_url = 'https://playwright.dev'

export const throwingError:(errorMessage:string) => never = errorMessage => { throw new Error(errorMessage) }

export async function verifyStatusAndReturnJSON(response:APIResponse, expectedStatus:number){
    const status:number = response.status();
    if (status!==expectedStatus) throwingError(`unexpected status code: ${status}, instead of ${expectedStatus}`)
    return await response.json()
}