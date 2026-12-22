/* CẤU HÌNH FIREBASE: dán đoạn firebaseConfig lấy từ Firebase console vào đây
   (Project settings > General > Your apps > Web app > SDK setup and configuration > Config). */
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCvSI0nef99FR76iL74OwBkdytzHbER2L8',
  authDomain: 'vatli11-nhatanh.firebaseapp.com',
  projectId: 'vatli11-nhatanh',
  storageBucket: 'vatli11-nhatanh.firebasestorage.app',
  messagingSenderId: '130762268174',
  appId: '1:130762268174:web:71749f5d8336936a90e65f'
};
/* Email tài khoản giáo viên (xem được kết quả của mọi học sinh).
   Phải trùng với email trong tệp firestore.rules. Viết thường. */
export const TEACHER_EMAILS = ['phungnhatanh@gmail.com'];
