import { updateProfile } from 'firebase/auth';
import firebase from 'firebase/compat';
import React, { useState } from 'react'
import Avatar from 'react-avatar-edit';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '..';
import { useDispatch, useSelector } from 'react-redux';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { SetPhotoUrl } from '../redux/Slices/AuthSlice';


function UserAvatar() {
  const dispatch = useDispatch();
  const [photourl, Setphotourl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user] = useAuthState(auth as any);
  const [preview, setPreview] = useState(null);
  var url = useSelector<any, string>(state => state.AuthSlice.PhotoURL);
  function onClose() {
    setPreview(null);
  }
  function onCrop(pv: any) {
    setPreview(pv);
  }
  function getAvatar(elem: any) {

  }

  function onBeforeFileLoad(elem: any) {
    if (elem.target.files[0].size > 1026800) {
      alert("File is too big!");
      elem.target.value = "";
    }
  }

  function onFileLoad(event: React.ChangeEvent<HTMLInputElement> | File) {
    setLoading(true);
    setError(null);

    let file: File | null = null;

    if (event instanceof File) {
      file = event;
    }
    else if (event.target.files) {
      file = event.target.files[0];
    }


    if (!file || !user) {
      // User is not signed in, handle this case
      return;
    }


    const storageRef = ref(getStorage(), 'avatars/' + user.uid);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on('state_changed', 
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          updateProfile(user!, { photoURL: downloadURL });
          Setphotourl(downloadURL);
          setLoading(false);
        });
      }
    );
    dispatch(SetPhotoUrl(photourl));         
    console.log('адрес - ', url);
  }

  return (
    <div>
      <Avatar
        width={300}
        height={300}
        onCrop={onCrop}
        onClose={onClose}
        onBeforeFileLoad={onBeforeFileLoad}
        onFileLoad={onFileLoad}
        src={url}
      />
      {loading && <div>Uploading...</div>}
      {error && <div>Error: {error}</div>}
      {preview && <img src={preview} alt="Preview" />}
    </div>
  );
}

export default UserAvatar;
