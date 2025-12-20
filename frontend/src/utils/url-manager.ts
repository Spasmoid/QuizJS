export class UrlManager {
    static checkUserData() {
        const name: string | null = sessionStorage.getItem("name");
        const lastName: string | null = sessionStorage.getItem("last-name");
        const email: string | null = sessionStorage.getItem("email");

        if (!name || !lastName || !email) {
            sessionStorage.clear();
            location.href = '../../templates/index.html';
        }
    }
}