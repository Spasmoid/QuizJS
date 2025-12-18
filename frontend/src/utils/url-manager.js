export class UrlManager {
    static checkUserData() {
        const name = sessionStorage.getItem("name");
        const lastName = sessionStorage.getItem("last-name");
        const email = sessionStorage.getItem("email");

        if (!name || !lastName || !email) {
            sessionStorage.clear();
            location.href = '../../templates/index.html';
        }
    }
}