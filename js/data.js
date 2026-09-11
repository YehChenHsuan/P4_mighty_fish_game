/**
 * ALICE ESL Phonics P4 - Mighty Fish 3D 海底探險題庫資料
 * 課本學習範圍：Page 04 - 12
 * 主題：Farm Animals, Beginning Sounds & Consonant Blends
 */

const P4_FISH_QUESTIONS = [
  {
    "id": "fish-qa-1",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Can the cow run fast?",
    "questionZh": "乳牛能跑得快嗎？",
    "speechText": "Can the cow run fast?",
    "options": [
      "Yes, it can.",
      "No, it can't.",
      "Yes, it drum."
    ],
    "correct": "Yes, it can.",
    "audioFallback": "P4_flashcards_audios/P4_cow.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-2",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Can the spider swim?",
    "questionZh": "蜘蛛會游泳嗎？",
    "speechText": "Can the spider swim?",
    "options": [
      "No, it can't.",
      "Yes, it can.",
      "Yes, it slide."
    ],
    "correct": "No, it can't.",
    "audioFallback": "P4_flashcards_audios/P4_spider.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-3",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Which word begins with Cc?",
    "questionZh": "哪一個單字是 Cc 開頭？",
    "speechText": "Which word begins with Cc?",
    "options": [
      "cat",
      "goat",
      "pig"
    ],
    "correct": "cat",
    "audioFallback": "P4_flashcards_audios/P4_cat.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-4",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Which word begins with Gg?",
    "questionZh": "哪一個單字是 Gg 開頭？",
    "speechText": "Which word begins with Gg?",
    "options": [
      "goat",
      "police",
      "catch"
    ],
    "correct": "goat",
    "audioFallback": "P4_flashcards_audios/P4_goat.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-5",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Which word has L-blend cl?",
    "questionZh": "哪一個單字是 cl 混合音？",
    "speechText": "Which word has L-blend cl?",
    "options": [
      "clock",
      "bread",
      "train"
    ],
    "correct": "clock",
    "audioFallback": "P4_flashcards_audios/P4_clock.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-6",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Which word has R-blend tr?",
    "questionZh": "哪一個單字是 tr 混合音？",
    "speechText": "Which word has R-blend tr?",
    "options": [
      "train",
      "blue",
      "glass"
    ],
    "correct": "train",
    "audioFallback": "P4_flashcards_audios/P4_train.mp3",
    "voiceType": "speech"
  }
];

if (typeof window !== "undefined") {
  window.P1_FISH_QUESTIONS = P4_FISH_QUESTIONS;
  window.P4_FISH_QUESTIONS = P4_FISH_QUESTIONS;
  window.P1_QUESTIONS_DATA = P4_FISH_QUESTIONS;
  window.P4_QUESTIONS_DATA = P4_FISH_QUESTIONS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    P1_FISH_QUESTIONS: P4_FISH_QUESTIONS,
    P4_FISH_QUESTIONS,
    P1_QUESTIONS_DATA: P4_FISH_QUESTIONS
  };
}
