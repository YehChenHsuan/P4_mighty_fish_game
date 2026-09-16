/**
 * ALICE ESL Phonics P4 - 大魚吃小魚英文冒險題庫 (data.js)
 * 課本學習範圍：Page 04 - 12
 * 主題：Farm Animals, Beginning Sounds & Consonant Blends
 */

window.BOOK_ID = "P4";
const FISH_QUESTIONS = [
  {
    "id": "fish-qa-1",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Can the cow eat grass?",
    "questionZh": "母牛會吃草嗎？",
    "speechText": "Can the cow eat grass?",
    "options": [
      "Yes, it can.",
      "No, it can't.",
      "Yes, it drum."
    ],
    "correct": "Yes, it can.",
    "audioFallback": "P4_flashcards_audios/P4_cow.mp3",
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
  },
  {
    "id": "fish-qa-2",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "questionEn": "Can the duck swim?",
    "questionZh": "鴨子會游泳嗎？",
    "speechText": "Can the duck swim?",
    "options": [
      "Yes, it can.",
      "No, it can't.",
      "No, it fly."
    ],
    "correct": "Yes, it can.",
    "audioFallback": "P4_flashcards_audios/P4_duck.mp3",
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
  },
  {
    "id": "fish-qa-3",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "type": "PHONICS",
    "questionEn": "Which word begins with the letter CC?",
    "questionZh": "哪一個單字是 Cc 開頭？",
    "speechText": "Which word begins with the letter CC?",
    "options": [
      "cat",
      "goat",
      "pig"
    ],
    "correct": "cat",
    "audioFallback": "P4_flashcards_audios/P4_cat.mp3",
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
  },
  {
    "id": "fish-qa-4",
    "type": "QA",
    "source": "ALICE ESL Phonics P4 Page 04 - 12",
    "type": "PHONICS",
    "questionEn": "Which word begins with the letter GG?",
    "questionZh": "哪一個單字是 Gg 開頭？",
    "speechText": "Which word begins with the letter GG?",
    "options": [
      "goat",
      "police",
      "catch"
    ],
    "correct": "goat",
    "audioFallback": "P4_flashcards_audios/P4_goat.mp3",
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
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
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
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
    "theme": "Farm Animals, Beginning Sounds & Consonant Blends"
  }
];

if (typeof window !== "undefined") {
  window.FISH_QUESTIONS = FISH_QUESTIONS;
  window.P4_FISH_QUESTIONS = FISH_QUESTIONS;
  window.P1_FISH_QUESTIONS = FISH_QUESTIONS;
  window[`${window.BOOK_ID}_FISH_QUESTIONS`] = FISH_QUESTIONS;
}
