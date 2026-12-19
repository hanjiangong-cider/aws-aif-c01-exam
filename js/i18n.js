/**
 * i18n.js - 界面文字国际化
 */

const I18n = {
  translations: {
    zh: {
      progress: '进度',
      correctRate: '正确率',
      favorites: '收藏',
      training: '错题训练',
      trainingHint: '按累计错误次数混排，训练不改变原答题记录。',
      newRound: '重新混排',
      restartRound: '结束当前训练并重新混排？累计错误次数会保留。',
      noMistakes: '还没有错题，答错后即可开始训练。',
      showAll: '显示全部',
      showFav: '只看收藏',
      showWrong: '只看错题',
      questionNav: '题号导航',
      of: ' / ',
      favorite: '收藏',
      submit: '提交答案',
      reset: '重置',
      analysis: '答案解析',
      prev: '上一题',
      next: '下一题',
      keyboardHint: '⌨ Q / ← 上一题，E / → 下一题 · 1–4 选 A–D，5 选 E，选满自动提交',
      correctAnswer: '正确答案',
      yourAnswer: '你的答案',
      correct: '回答正确！',
      wrong: '回答错误',
      notAnswered: '未作答',
      singleChoice: '单选题',
      multipleChoice: '多选题',
      section: '部分',
      noSection: '无分类',
      answered: '已答',
      unanswered: '未答',
      confirmReset: '确定要清空本题答题记录吗？',
      confirmResetAll: '确定要清空所有答题记录和收藏吗？此操作不可撤销。'
    },
    en: {
      progress: 'Progress',
      correctRate: 'Accuracy',
      favorites: 'Starred',
      training: 'Mistake Practice',
      trainingHint: 'Mixed by mistake count. Original answers stay unchanged.',
      newRound: 'Shuffle again',
      restartRound: 'Replace this round? Mistake counts will be kept.',
      noMistakes: 'No mistakes to practice yet.',
      showAll: 'Show All',
      showFav: 'Starred Only',
      showWrong: 'Wrong Only',
      questionNav: 'Question Nav',
      of: ' / ',
      favorite: 'Star',
      submit: 'Submit',
      reset: 'Reset',
      analysis: 'Explanation',
      prev: 'Previous',
      next: 'Next',
      keyboardHint: '⌨ Q / ← Prev, E / → Next · 1–5 select A–E and auto-submit when complete',
      correctAnswer: 'Correct answer',
      yourAnswer: 'Your answer',
      correct: 'Correct!',
      wrong: 'Wrong answer',
      notAnswered: 'Not answered',
      singleChoice: 'Single Choice',
      multipleChoice: 'Multiple Choice',
      section: 'Section',
      noSection: 'N/A',
      answered: 'Answered',
      unanswered: 'Unanswered',
      confirmReset: 'Reset this question?',
      confirmResetAll: 'Clear ALL answers and favorites? This cannot be undone.'
    }
  },

  currentLang: 'zh',

  init(lang) {
    this.currentLang = lang || 'zh';
  },

  t(key) {
    return this.translations[this.currentLang][key] || key;
  },

  apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
  },

  setLang(lang) {
    this.currentLang = lang;
    this.apply();
    // 更新语言按钮
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }
};
