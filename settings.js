// settings.js
module.exports = {
  // ========== BOT TOKENS ==========
  BOT_TOKEN: '9017968166:AAE0aoQt8eLPkXAsUmejdFSxiaeibz0A4Vc',
  BOT_TOKEN_OTP: '9134818263:AAEK_TaZuwKcyckArb7S8NaWWiI1oE4-mJY',

  // ========== OWNER CONFIG ==========
  OWNER_IDS: ['8810019987'],
  OWNER_ID: 12345, //ID TELE LU
  OWNER_LINK: 'https://t.me/navvaj',

  // ========== API & INTERVAL ==========
  API_URL: 'https://numberpanel.tech/api/otp?count=800000', 
  INTERVAL: 1000, // Dipercepat ke 1 detik biar auto detect OTP kilat

  // ========== FORCE JOIN ==========
  CHANNEL_1: 'allnumberxnav', //username ch
  CHANNEL_2: 'navainformation', //username ch

  // ========== CHANNELS & LINKS ==========
  LOG_CHANNEL_ID: '-1004470763810', //id ch
  SUPPORT_CHANNEL: 'navainformation', // username ch
  OTP_GROUP_URL: 'https://t.me/xnavotp', //grup otp
  BOT_USERNAME: 'numberxnav_bot', //bot username lu
  GRUB_NOKOS: 'jubelnokosnava', //grub jualan lu
  FILES_DIR: './files',

  // ========== BROADCAST CONFIG ==========
  BROADCAST_DELAY: 50,
  BROADCAST_BATCH: 50,

  // ========== OTP CONFIG ==========
  OTP_DELETE_TIMEOUT: 5 * 60 * 1000,
  MAX_RETRY: 3,
  TIMEOUT: 30000
};