export class CommonLib {
    constructor(page) {
        this.page = page;
    }

    getRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        const charactersLength = characters.length; 
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

    getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getCurrentDate() {
        const date = new Date();
        return date.toISOString().split('T')[0]; // Returns date in YYYY-MM-DD format
    }

    getCurrentTime() {
        const date = new Date();
        return date.toTimeString().split(' ')[0]; // Returns time in HH:MM:SS format
    }

    getCurrentTimeInMillis() {
        return Date.now();
    }
}