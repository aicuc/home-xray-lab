import { DETECTOR_QUIZZES, getNodeById } from '../data/index.js';

/**
 * Interactive 3D Renter Blind-Test Detective Quiz Engine ("验房侦探盲测").
 * Evaluates user clicks on 3D apartment hotspots against real hazard scenarios.
 */
export class DetectiveQuizEngine {
  constructor(quizzes = DETECTOR_QUIZZES) {
    this.quizzes = quizzes;
    this.active = false;
    this.currentIndex = 0;
    this.attemptsOnCurrent = 0;
    this.solvedIds = new Set();
    this.totalScore = 0;
    this.totalSubmissions = 0;
    this.correctSubmissions = 0;
    this.lastFeedback = null;
  }

  start() {
    this.active = true;
    this.currentIndex = 0;
    this.attemptsOnCurrent = 0;
    this.solvedIds.clear();
    this.totalScore = 0;
    this.totalSubmissions = 0;
    this.correctSubmissions = 0;
    this.lastFeedback = null;
    return this.getState();
  }

  stop() {
    this.active = false;
    this.lastFeedback = null;
    return this.getState();
  }

  getCurrentQuiz() {
    return this.quizzes[this.currentIndex] || this.quizzes[0];
  }

  submitNodeGuess(nodeId) {
    if (!this.active) return null;
    const quiz = this.getCurrentQuiz();
    const guessedNode = getNodeById(nodeId);
    if (!guessedNode || !quiz) return null;

    this.totalSubmissions += 1;
    this.attemptsOnCurrent += 1;

    const isExact = guessedNode.id === quiz.primaryTargetId;
    const isAcceptable = quiz.acceptableIds.includes(guessedNode.id);

    if (isExact || isAcceptable) {
      this.correctSubmissions += 1;
      let pointsEarned = 0;
      if (!this.solvedIds.has(quiz.id)) {
        this.solvedIds.add(quiz.id);
        pointsEarned = this.attemptsOnCurrent === 1 ? 100 : this.attemptsOnCurrent === 2 ? 75 : 50;
        this.totalScore += pointsEarned;
      }
      this.lastFeedback = {
        correct: true,
        isExact,
        pointsEarned,
        guessedNode,
        targetNode: getNodeById(quiz.primaryTargetId),
        message: isExact
          ? `精准锁定头号病灶「${guessedNode.title}」！`
          : `排查方向正确！「${guessedNode.title}」属于同源关联隐患（核心源头为「${getNodeById(quiz.primaryTargetId)?.title}」）。`,
        explanation: quiz.explanation
      };
    } else {
      this.lastFeedback = {
        correct: false,
        isExact: false,
        pointsEarned: 0,
        guessedNode,
        targetNode: getNodeById(quiz.primaryTargetId),
        message: `「${guessedNode.title}」位于${guessedNode.zoneLabel}，并非本案最优先排查点，再结合线索观察一下！`,
        explanation: `提示：注意题干中的「${quiz.clueTags.join(' / ')}」特征，可切换至推荐透视模式寻找对应管路或板材。`
      };
    }

    return this.lastFeedback;
  }

  nextCase() {
    this.currentIndex = (this.currentIndex + 1) % this.quizzes.length;
    this.attemptsOnCurrent = 0;
    this.lastFeedback = null;
    return this.getState();
  }

  prevCase() {
    this.currentIndex = (this.currentIndex - 1 + this.quizzes.length) % this.quizzes.length;
    this.attemptsOnCurrent = 0;
    this.lastFeedback = null;
    return this.getState();
  }

  getAccuracyPercent() {
    if (this.totalSubmissions === 0) return 100;
    return Math.round((this.correctSubmissions / this.totalSubmissions) * 100);
  }

  getState() {
    const quiz = this.getCurrentQuiz();
    return {
      active: this.active,
      currentIndex: this.currentIndex,
      totalCases: this.quizzes.length,
      solvedCount: this.solvedIds.size,
      isCurrentSolved: quiz ? this.solvedIds.has(quiz.id) : false,
      totalScore: this.totalScore,
      maxPossibleScore: this.quizzes.length * 100,
      accuracyPercent: this.getAccuracyPercent(),
      quiz,
      lastFeedback: this.lastFeedback
    };
  }
}
