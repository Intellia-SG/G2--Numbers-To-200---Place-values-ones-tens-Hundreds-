// scripts/generate_audio.js
// Audio Generation Script for Grade 2 Place Value
// Generates pre-rendered .mp3 files using the ElevenLabs API
// and writes src/utils/audioMap.js for zero-latency static playback.
//
// Usage:
//   node scripts/generate_audio.js
//
// Requires VITE_ELEVENLABS_API_KEY in .env.local (root of project)

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// ── Load .env.local manually ────────────────────────────────────────────────
function loadEnvLocal() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}
loadEnvLocal();

// ── ElevenLabs config ───────────────────────────────────────────────────────
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice — Clear, Engaging Educator
const MODEL_ID = 'eleven_multilingual_v2';
const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;

// Voice settings tuned to young learners
const VOICE_SETTINGS = {
  celebration:  { stability: 0.16, similarity_boost: 0.48, style: 0.70, use_speaker_boost: true },
  encouragement:{ stability: 0.20, similarity_boost: 0.54, style: 0.58, use_speaker_boost: true },
  question:     { stability: 0.24, similarity_boost: 0.58, style: 0.42, use_speaker_boost: true },
  emphasis:     { stability: 0.22, similarity_boost: 0.56, style: 0.36, use_speaker_boost: true },
  thinking:     { stability: 0.26, similarity_boost: 0.60, style: 0.28, use_speaker_boost: true },
  statement:    { stability: 0.22, similarity_boost: 0.56, style: 0.44, use_speaker_boost: true },
  instruction:  { stability: 0.22, similarity_boost: 0.56, style: 0.44, use_speaker_boost: true },
};

// ── Narration phrases (Strict 1:1 parity with narration.js & UI) ─────────────
const PHRASES = [
  // Intro Screen
  { text: "Ready to explore numbers beyond 100?",                                                                                    style: 'question'      },
  { text: "Join Leo and Maya on an adventure to master hundreds, tens, and ones through stories, interactive labs, and boss battles!",style: 'statement'     },
  { text: "Let's discover how place value builds every number up to 200.",                                                           style: 'thinking'      },

  // Wonder Phase
  { text: "I have 1 hundred, 3 tens and 5 ones. What number am I?",                                                                 style: 'question'      },
  { text: "Let's think about this together.",                                                                                        style: 'thinking'      },
  { text: "When we count past ninety-nine, we reach one hundred.",                                                                  style: 'emphasis'      },
  { text: "One hundred is a very special number. It is made of 10 tens!",                                                            style: 'statement'     },

  // Story Phase — Scene 1
  { text: "Leo and Maya visited the sunny fresh fruit market with their class.",                                                     style: 'statement'     },
  { text: "They saw a giant wooden crate packed with 100 sweet golden mangoes!",                                                     style: 'statement'     },
  { text: "That is 10 rows of 10 mangoes = 100!",                                                                                   style: 'emphasis'      },
  { text: "10 tens make One Hundred!",                                                                                               style: 'statement'     },

  // Story Phase — Scene 2
  { text: "100 is a super special number!",                                                                                         style: 'statement'     },
  { text: "The friendly storekeeper showed Leo and Maya that 100 mangoes in a crate is the same as 10 tens.",                       style: 'statement'     },
  { text: "On our Place Value chart: 1 in the Hundreds place, 0 in Tens, and 0 in Ones!",                                           style: 'emphasis'      },

  // Story Phase — Scene 3
  { text: "Then the storekeeper packed an order: 1 big crate of 100 mangoes, 4 bags of 10 mangoes, and 7 single mangoes.",         style: 'statement'     },
  { text: "Together, they make: 1 hundred + 4 tens + 7 ones = 147!",                                                                style: 'emphasis'      },
  { text: "100 + 40 + 7 = 147!",                                                                                                    style: 'statement'     },

  // Story Phase — Scene 4
  { text: "Place value works for all numbers!",                                                                                     style: 'statement'     },
  { text: "To compare 120 and 98, look at the hundreds place first.",                                                               style: 'statement'     },
  { text: "120 has 1 hundred, but 98 has 0 hundreds.",                                                                              style: 'emphasis'      },
  { text: "That is why 120 is always greater than 98!",                                                                             style: 'celebration'   },

  // Simulate Phase — Station A
  { text: "Welcome to Station A: Base-10 Block Factory!",                                                                           style: 'instruction'   },
  { text: "Stamp Hundreds flats, Tens rods, and Ones cubes to build the target number.",                                            style: 'statement'     },
  { text: "Use the regrouping tool when you collect 10 ones or 10 tens!",                                                           style: 'thinking'      },

  // Simulate Phase — Station B
  { text: "Welcome to Station B: Mystery Number Vault!",                                                                            style: 'instruction'   },
  { text: "Turn the Hundreds, Tens, and Ones dials to decode the mystery number clues.",                                            style: 'statement'     },
  { text: "Match the expanded form to crack open the treasure chest!",                                                              style: 'thinking'      },

  // Simulate Phase — Station C
  { text: "Welcome to Station C: Balance Scale Comparison!",                                                                        style: 'instruction'   },
  { text: "Weigh two numbers on the balance scale.",                                                                                style: 'statement'     },
  { text: "Compare the hundreds, tens, and ones to choose less than, greater than, or equal to!",                                   style: 'question'      },

  // Simulate Phase — Station D
  { text: "Welcome to Station D: Number Line Rocket Launch!",                                                                       style: 'instruction'   },
  { text: "Slide the rocket to the exact target number on the number line.",                                                        style: 'statement'     },
  { text: "Position the rocket accurately to launch into space!",                                                                   style: 'celebration'   },

  // Simulate Phase Feedback
  { text: "You built more than the target! Remove some blocks.",                                                    style: 'encouragement' },
  { text: "Not quite enough blocks! Add more to reach the target.",                                                 style: 'encouragement' },
  { text: "The vault stays locked! Check the clue and adjust the dials.",                                           style: 'encouragement' },
  { text: "Not quite balanced! Look at the hundreds first, then tens, then ones.",                                  style: 'encouragement' },

  // Play Phase Feedbacks
  { text: "That's correct! Well done!",                                                                                             style: 'celebration'   },
  { text: "Spot on! 3 in a row! Bonus points unlocked!",                                                                            style: 'celebration'   },
  { text: "Incredible streak! 5 in a row! You're on fire!",                                                                         style: 'celebration'   },
  { text: "Unstoppable! 10 in a row! You are a Place Value Legend!",                                                                style: 'celebration'   },
  { text: "Not quite, but you're learning!",                                                                                        style: 'encouragement' },
  { text: "Look at each place value column carefully and try the next one!",                                                        style: 'thinking'      },
  { text: "Here is a helpful clue! Check the first hint.",                                                                          style: 'thinking'      },
  { text: "Here is a deeper hint to guide you to the answer.",                                                                      style: 'thinking'      },
  { text: "World Complete! You conquered all 10 questions in this world!",                                                          style: 'celebration'   },
  { text: "Ready to challenge the boss or travel to the next world?",                                                              style: 'celebration'   },
  { text: "Boss Battle activated!",                                                                                                 style: 'emphasis'      },
  { text: "Answer all challenge questions correctly to defeat the boss and claim your badge!",                                      style: 'statement'     },
  { text: "Victory! You defeated the boss and claimed your special badge!",                                                         style: 'celebration'   },
  { text: "You are truly mastering Place Value!",                                                                                   style: 'celebration'   },

  // Reflect Phase
  { text: "Welcome to the Reflection Phase!",                                                                                       style: 'statement'     },
  { text: "Let's review the key rules of place value, check your understanding, and see your scorecard.",                           style: 'thinking'      },
  { text: "Outstanding work! You have mastered Grade 2 Place Value to 200!",                                                        style: 'celebration'   },
  { text: "You've earned your Grand Master Trophy!",                                                                                style: 'celebration'   },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .substring(0, 60);
}

async function generateAudio(text, style, index) {
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: {
        'Accept':       'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key':   API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: {
          stability:         settings.stability,
          similarity_boost:  settings.similarity_boost,
          style:             settings.style,
          use_speaker_boost: settings.use_speaker_boost,
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text().catch(() => response.statusText);
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }

  const audioBuffer = await response.arrayBuffer();
  const filename    = `audio_${slugify(text)}_${index}.mp3`;
  const audioDir    = path.join(__dirname, '..', 'public', 'assets', 'audio');
  const filepath    = path.join(audioDir, filename);

  if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });
  fs.writeFileSync(filepath, Buffer.from(audioBuffer));
  console.log(`  ✓ ${filename}`);

  return { text, path: `/assets/audio/${filename}` };
}

async function main() {
  console.log('\n🎵  Grade 2 Place Value — Audio Generation\n');

  if (!API_KEY || API_KEY === 'your_api_key_here') {
    console.error('❌  VITE_ELEVENLABS_API_KEY not set.');
    console.log('   1. Set VITE_ELEVENLABS_API_KEY in .env.local');
    console.log('   2. Re-run: node scripts/generate_audio.js\n');
    process.exit(1);
  }

  console.log(`   Voice:   Alice (${VOICE_ID})`);
  console.log(`   Model:   ${MODEL_ID}`);
  console.log(`   Phrases: ${PHRASES.length}\n`);

  const audioMapEntries = {};
  let generated = 0;
  let failed    = 0;

  for (let i = 0; i < PHRASES.length; i++) {
    const { text, style } = PHRASES[i];
    process.stdout.write(`[${String(i + 1).padStart(2)}/${PHRASES.length}] "${text.substring(0, 55)}${text.length > 55 ? '…' : ''}"\n`);

    try {
      const result = await generateAudio(text, style, i);
      audioMapEntries[result.text] = result.path;
      generated++;
    } catch (err) {
      console.error(`  ✗ Failed: ${err.message}`);
      failed++;
    }

    if (i < PHRASES.length - 1) {
      await new Promise(r => setTimeout(r, 500));
    }
  }

  const audioMapPath    = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');
  const audioMapContent =
`// Auto-generated audio map — DO NOT EDIT MANUALLY
// Run: node scripts/generate_audio.js
// Generated: ${new Date().toISOString()}

const audioMap = ${JSON.stringify(audioMapEntries, null, 2)};

export default audioMap;
`;

  fs.writeFileSync(audioMapPath, audioMapContent);
  console.log(`\n✅  Generated: ${generated}  ❌  Failed: ${failed}`);
  console.log(`📄  audioMap written → src/utils/audioMap.js\n`);
}

main().catch(err => { console.error('\nFatal:', err); process.exit(1); });
