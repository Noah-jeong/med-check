// 공개해도 되는 값만 둔다 (publishable key는 RLS 규칙이 지킨다). secret 키는 절대 넣지 말 것.
window.MED_CONFIG = {
  url: 'https://uoxdnvxoolktfvyekpda.supabase.co',
  key: 'sb_publishable_fjDgTXNx0TXIbkeu-yO0Ew_Geg6P7Gb',
  vapid: 'BK2sdSny5mfBuU3sW2CuqO8Mf_MJCGS-yqCrerXHAGvx3ApN1ncxJFUdSIqGjCnC0Bt6LOrPE2yAk0OftykFXbY' // 푸시 공개키(공개해도 됨). 비공개키는 서버 비밀값에만 둔다.
};
