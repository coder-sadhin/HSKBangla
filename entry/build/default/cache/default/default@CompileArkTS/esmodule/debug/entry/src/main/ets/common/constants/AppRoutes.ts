export class AppRoutes {
    static readonly HOME: string = 'pages/SwiperIndex';
    static readonly WORD_LIST: string = 'pages/WordListPage';
    static readonly WORD_DETAIL: string = 'pages/WordDetailPage';
    static readonly FLASHCARDS: string = 'pages/FlashcardPage';
    static readonly QUIZ: string = 'pages/QuizPage';
}
export interface WordListParams {
    level?: string;
    category?: string;
    query?: string;
    favoritesOnly?: boolean;
    tabRoot?: boolean;
}
export interface WordDetailParams {
    level?: string;
    id?: number;
}
export interface PracticeParams {
    level?: string;
    tabRoot?: boolean;
}
