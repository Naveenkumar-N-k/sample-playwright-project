import { Page } from "@playwright/test";

export class HomePage{
    apiOption; topNavPanel;
    constructor(public page:Page){
        // locators
        this.topNavPanel = page.getByRole('navigation', {name:/^Main$/i})
                                    .filter({has:page.getByRole('link', {name:/^Docs$/i})})
                                    .filter({has:page.getByRole('link', {name:/Playwright/i})});
        this.apiOption = this.topNavPanel.getByRole('link', {name:/^API$/i}) 
    }
}

export class DocsPage extends HomePage{
    sideBar;
    constructor(page:Page){
        super(page);
        this.sideBar = page.getByRole('navigation', {name:/^Docs sidebar$/i});
    }
}

export class APIPage extends DocsPage{
    constructor(page:Page){
        super(page);
    }
}