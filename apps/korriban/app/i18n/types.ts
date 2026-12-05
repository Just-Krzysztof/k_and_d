export type Dictionary = {
  metadata: {
    title: string;
    description: string;
  };
  home: {
    title: string;
    description: string;
    import: string
    generate: string
  };
  generator: {
    title: string;
    intro: string;
    applicationTitle: string;
    applicationDescription: string;
    currency: string;
    defaultRate: string;
    category: string;
    categoryName: string;
    goToCategory: string;
    scrollToTop: string;
    categoryRate: string;
    categoryRateHint: string;
    task: string;
    taskName: string;
    taskDescription: string;
    minHours: string;
    maxHours: string;
    addCategory: string;
    addTask: string;
    insertTaskAfter: string;
    removeCategory: string;
    removeTask: string;
    moveUp: string;
    moveDown: string;
    summary: string;
    categorySubtotal: string;
    hours: string;
    preview: string;
    backToEditor: string;
    backHome: string;
    savedLocally: string;
    waitingForNumbers: string;
    previewTitle: string;
    pdfDownload: string;
    pdfPreparing: string;
    pdfError: string;
    noDescription: string;
    titleRequired: string;
    titleTooLong: string;
    descriptionRequired: string;
    descriptionTooLong: string;
    defaultRateInvalid: string;
    categoryRequired: string;
    taskRequired: string;
    atLeastOneCategory: string;
    atLeastOneTask: string;
    numberInvalid: string;
    maxBelowMin: string;
    storageError: string;
  };
  language: {
    label: string;
    polish: string;
    english: string;
  };
};
