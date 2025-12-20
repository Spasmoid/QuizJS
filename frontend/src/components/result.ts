import {UrlManager} from "../utils/url-manager";
import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";
import {Auth} from "../services/auth";
import {UserInfoType} from "../types/user-info.type";
import {DefaultResponseType} from "../types/default-response.type";
import {PassTestResponseType} from "../types/pass-test-response.type";

export class Result {
    reviewButton: HTMLElement | null;
    testId: string | null;

    constructor() {
        UrlManager.checkUserData();
        this.reviewButton = null;
        this.testId = sessionStorage.getItem("id");

        this.init();

        this.reviewButton = document.getElementById('review-answers-link');
    }

    private async init(): Promise<void> {
        const userInfo: UserInfoType | null = Auth.getUserInfo();
        if (!userInfo) {
            location.href = '#/';
            sessionStorage.clear();
            return;
        }

        if (this.testId) {
            try {
                const result: DefaultResponseType | PassTestResponseType = await CustomHttp.request(config.host + '/tests/' + this.testId + '/result?userId=' + userInfo.userId);

                if (result) {
                    if ((result as DefaultResponseType).error !== undefined) {
                        throw new Error((result as DefaultResponseType).message);
                    }
                    const resultScoreElement: HTMLElement | null = document.getElementById('result-score');
                    if (resultScoreElement) {
                        resultScoreElement.innerText = (result as PassTestResponseType).score + '/' + (result as PassTestResponseType).total;
                    }
                    return;
                }
            } catch (error) {
                console.log(error);
            }
        }
        location.href = '#/';
        sessionStorage.clear();
    }
}