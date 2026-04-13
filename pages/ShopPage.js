export class ShopPage {

    constructor(page) {  
        this.page = page;
    }   

    getCategoryLinks() {
        return this.page.locator("//a[@class='list-group-item']");
    }

    getCategory1Link() {
        return this.page.locator("//a[text()='Category 1']");
    }

    getCategory2Link() {
        return this.page.locator("//a[text()='Category 2']");
    }
}