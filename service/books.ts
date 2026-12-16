import { APIRequestContext, APIResponse } from "@playwright/test";

export class Books{
    constructor(
        private request:APIRequestContext
    ){}
    async getBooks():Promise<APIResponse>{
        return await this.request.get('./books')
    }
}