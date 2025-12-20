// import {UrlManager} from "../utils/url-manager";
// import {CustomHttp} from "../services/custom-http";
// import config from "../../config/config";
// import {Auth} from "../services/auth";
// import {UserInfoType} from "../types/user-info.type";
// import {DefaultResponseType} from "../types/default-response.type";
// import {TestResultType} from "../types/test-result.type";
// import {PassTestResponseType} from "../types/pass-test-response.type";
// import {QuizQuestionType, QuizType} from "../types/quiz.type";
//
// export class Review {
//     userAnswers: QuizQuestionType | undefined;
//     results: QuizType | null;
//     testId: string | null;
//     userInfo: UserInfoType | null;
//
//     constructor() {
//         UrlManager.checkUserData();
//
//         this.userAnswers = undefined;
//         this.userData = null;
//         this.results = null;
//         this.testId = sessionStorage.getItem('id');
//         this.userInfo = Auth.getUserInfo();
//
//         this.init();
//     }
//
//     async init() {
//         if (this.testId && this.userInfo) {
//             try {
//                 const result: DefaultResponseType | QuizType = await CustomHttp.request(config.host + '/tests/' + this.testId + '/result/details?userId=' + this.userInfo.userId);
//                 if (result) {
//                     if ((result as DefaultResponseType).error !== undefined) {
//                         throw new Error((result as DefaultResponseType).message);
//                     }
//
//                     if ('test' in result) {
//                         this.results = result.test as QuizType;
//                         this.userAnswers = this.results.questions.map(item => {
//                             return item.answers.find(item => item.hasOwnProperty('correct'));
//                         });
//                     }
//
//                     this.showQuiz();
//                 }
//             } catch (error) {
//                 return console.log(error);
//             }
//         }
//     }
//
//     showQuiz() {
//         this.setLinks();
//
//         let cnt = 0;
//
//         document.querySelector('.review-pre-title span').innerText = this.results.name;
//
//         this.userData = document.querySelector('.review-user-info span');
//         this.userData.innerText = this.userInfo.fullName + ', ' + Auth.getEmail();
//
//         const reviewQuestions = document.getElementsByClassName('review-questions')[0];
//
//         this.results.questions.forEach((item, id) => {
//             const reviewQuestion = document.createElement('div');
//             reviewQuestion.classList.add('review-question');
//
//             const reviewQuestionTitle = document.createElement('div');
//             reviewQuestionTitle.classList.add('review-question-title');
//             reviewQuestionTitle.setAttribute('id', 'question-' + (id + 1));
//             reviewQuestionTitle.innerHTML = 'Вопрос ' + (id + 1) + ': <span>' + item.question + '</span>';
//
//             const reviewQuestionAnswers = document.createElement('ul');
//             reviewQuestionAnswers.classList.add('review-question-answers');
//
//             let reviewQuestionAnswer = null;
//             item.answers.forEach((answer) => {
//                 reviewQuestionAnswer = document.createElement('li');
//                 reviewQuestionAnswer.classList.add('review-question-answer');
//                 reviewQuestionAnswer.innerText = answer.answer;
//
//                 if (this.userAnswers[cnt] && answer.id === this.userAnswers[cnt].id) {
//                     if (this.userAnswers[cnt].correct) {
//                         reviewQuestionAnswer.classList.add('right');
//                     } else {
//                         reviewQuestionAnswer.classList.add('wrong');
//                     }
//                 }
//
//                 reviewQuestionAnswers.appendChild(reviewQuestionAnswer);
//             });
//             cnt++;
//
//             reviewQuestion.appendChild(reviewQuestionTitle);
//             reviewQuestion.appendChild(reviewQuestionAnswers);
//             reviewQuestions.appendChild(reviewQuestion);
//         });
//     }
//
//     setLinks() {
//         document.getElementById('review-action-back').onclick = () => {
//             location.href = '#/result';
//         };
//     }
// }