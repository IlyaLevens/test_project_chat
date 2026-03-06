import { DocumentData } from 'firebase/firestore';
import React, { useState, useEffect } from 'react';
import Avatar from '../components/Avatarka';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, firestore } from '..';
import Footer from '../components/Footer';
import Header from '../components/Header';
import styles from '../styles/pages/UserProfilePage.module.scss';

const UserProfile = () => {
  const [user] = useAuthState(auth as any);
  const [friends, setFriends] = useState<DocumentData[]>([]);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = firestore
      .collection('UserData')
      .doc(user.uid)
      .collection('UserFriends')
      .onSnapshot((snapshot) => {
        const friendsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          uid: doc.get('uid'),
          username: doc.get('username'),
        }));
        setFriends(friendsData);
      });

    return () => unsubscribe();
  }, [user]);

  if (!user) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <div className={styles.grid_page}>
      <Header />
      <div className={styles.main_centering}>
        <div className={styles.ProfileCard}>
          <Avatar />
          <h1>Friends:</h1>
          {friends.map((friend: any) => (
            <div key={friend.id}>
              <div>{friend.username}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserProfile;