import { APIRequestContext, APIResponse } from "@playwright/test";
import { api_base_url } from "../basic_utils";

export class Books{
    constructor(
        private request:APIRequestContext
    ){}

    async getBooks():Promise<APIResponse>{
        return await this.request.get(`${api_base_url}/books`)
    }
}