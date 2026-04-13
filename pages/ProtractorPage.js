export class ProtractorPage {
    
    constructor(page) {
        this.page = page;   
    }

    getNamefield() {
        return this.page.locator("//input[@name='name' and @minlength='2']");
    }   
}