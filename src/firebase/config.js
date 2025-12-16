import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyC5kVJqk7DLBufeM_2MIF_bySyLg-ZnD6Y',
  authDomain: 'scholarstream-861d7.firebaseapp.com',
  projectId: 'scholarstream-861d7',
  storageBucket: 'scholarstream-861d7.firebasestorage.app',
  messagingSenderId: '130386761958',
  appId: '1:130386761958:web:2c50477068f82966c40327',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
