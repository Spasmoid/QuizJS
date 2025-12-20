import {UrlManager} from "../utils/url-manager";
import {CustomHttp} from "../services/custom-http";
import config from "../../config/config";
import {Auth} from "../services/auth";
import {UserInfoType} from "../types/user-info.type";
import {DefaultResponseType} from "../types/default-response.type";
import {QuizType} from "../types/quiz.type";
import {UserAnswersType} from "../types/user-answers.type";

export class Review {
    private userAnswers: UserAnswersType[];
    private userData: HTMLElement | null;
    private results: QuizType | null;
    readonly testId: string | null;
    readonly userInfo: UserInfoType | null;

    constructor() {
        UrlManager.checkUserData();

        this.userAnswers = [];
        this.userData = null;
        this.results = null;
        this.testId = sessionStorage.getItem('id');
        this.userInfo = Auth.getUserInfo();

        this.init();
    }

    private async init(): Promise<void> {
        if (this.testId && this.userInfo) {
            try {
                const result: DefaultResponseType | QuizType = await CustomHttp.request(config.host + '/tests/' + this.testId + '/result/details?userId=' + this.userInfo.userId);
                if (result) {
                    if ((result as DefaultResponseType).error !== undefined) {
                        throw new Error((result as DefaultResponseType).message);
                    }

                    if ('test' in result) {
                        this.results = result.test as QuizType;
                        this.userAnswers = this.results.questions.map(item => {
                            return item.answers.find(item => item.hasOwnProperty('correct'));
                        }) as UserAnswersType[];
                    }

                    this.showQuiz();
                }
            } catch (error) {
                console.log(error);
                return;
            }
        }
    }

    private showQuiz(): void {
        if (!this.results) return;

        this.setLinks();

        let cnt: number = 0;

        const preTitleElement: HTMLElement | null = document.querySelector('.review-pre-title span');
        if (preTitleElement) {
            preTitleElement.innerText = this.results.name;
        }

        this.userData = document.querySelector('.review-user-info span');
        if (this.userData && this.userInfo) {
            this.userData.innerText = this.userInfo.fullName + ', ' + Auth.getEmail();
        }

        const reviewQuestions: Element | null = document.getElementsByClassName('review-questions')[0];

        this.results.questions.forEach((item, id) => {
            const reviewQuestion: HTMLElement | null = document.createElement('div');
            reviewQuestion.classList.add('review-question');

            const reviewQuestionTitle: HTMLElement | null = document.createElement('div');
            reviewQuestionTitle.classList.add('review-question-title');
            reviewQuestionTitle.setAttribute('id', 'question-' + (id + 1));
            reviewQuestionTitle.innerHTML = 'Вопрос' + (id + 1) + ': <span>' + item.question + '</span>';

            const reviewQuestionAnswers: HTMLElement | null = document.createElement('ul');
            reviewQuestionAnswers.classList.add('review-question-answers');

            let reviewQuestionAnswer: HTMLElement | null = null;
            item.answers.forEach((answer) => {
                reviewQuestionAnswer = document.createElement('li');
                reviewQuestionAnswer.classList.add('review-question-answer');
                reviewQuestionAnswer.innerText = answer.answer;

                if (this.userAnswers[cnt] && answer.id === this.userAnswers[cnt].id) {
                    if (this.userAnswers[cnt].correct) {
                        reviewQuestionAnswer.classList.add('right');
                    } else {
                        reviewQuestionAnswer.classList.add('wrong');
                    }
                }

                reviewQuestionAnswers.appendChild(reviewQuestionAnswer);
            });
            cnt++;

            reviewQuestion.appendChild(reviewQuestionTitle);
            reviewQuestion.appendChild(reviewQuestionAnswers);
            reviewQuestions.appendChild(reviewQuestion);
        });
    }

    setLinks() {
        const actionBackElement: HTMLElement | null = document.getElementById('review-action-back');
        if (actionBackElement) {
            actionBackElement.onclick = () => {
                location.href = '#/result';
            };
        }
    }
}