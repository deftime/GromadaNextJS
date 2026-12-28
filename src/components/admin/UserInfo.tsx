'use client'

import { type ChangeEvent, useContext, useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

import { Auth } from "@/components/admin/AuthClientProvider";
import { storage } from "@/api/firebase-client";
import { updateUser } from "@/actions/admin";

import { type MsgProps, Msg } from '@/components/admin/Msg'
import { SkeletonUserInfo } from "@/components/Skeletons";
import editIcon from '@/assets/edit.svg';
import '@/styles/admin/UserInfo.scss';

type EditType = {
  displayName: boolean,
  phoneNumber: boolean,
}

// Карточка текущего залогиненого администратора

export function UserInfo() {
  const [editMode, setEditMode] = useState<EditType>({ displayName: false, phoneNumber: false});
  const [msg, setMsg] = useState<MsgProps | null>(null);
  const [viewAva, setViewAva] = useState<string | null>(null);
  const user = useContext(Auth);

  // Сохраняем данные из полей, универсально для любого поля, проверяем по атрибуту
  const onSaveField = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!user || user === 'checking') return;
    setMsg(null);

    const result = await updateUser({ [event.target.name]: event.target.value });
    if (!result.error) {
      setEditMode({ ...editMode, [event.target.name]: false });
      await user?.reload();
    } else {
      console.log(result.error);
      setMsg({ msg: result.error, status: 'error' });
    }
  }

  // Загружаем или обновляем аву
  const onAddImage = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!user || user === 'checking') return;
    setMsg(null);

    const file = event.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop();
    const maxSize = 1024 * 1024;
    const needRef = `images/admin/ava-${user.uid}`; // Реф картинки на основе ID Юзера!
    if (file.size > maxSize) {
      setMsg({ msg: 'Image size is too big! Max 2MB', status: 'error' });
      return;
    }
    if (ext !== 'jpg' && ext !== 'jpeg' && ext !== 'png') {
      setMsg({ msg: 'File type is not supported! Accept only JPG, JPEG, PNG.', status: 'error' });
      return;
    }

    try {
      const picRef = ref(storage, needRef);
      await uploadBytes(picRef, file);
      const link = await getDownloadURL(picRef);
      await updateUser({ photoURL: link });
      await user?.reload();
      setViewAva(link);
      event.target.value = '';
    } catch(error) {
      console.error(error);
      setMsg({ msg: 'Image upload error!', status: 'error' });
      event.target.value = '';
    }

  }

  return (
    user && user !== 'checking' ? (
      <div className="user-block">
        <div className="title">Administrator:</div>
        <div className="inner">
          <div className="ava-box">
            <span>{user.email && user.email[0]}</span>
            {user.photoURL && <img className="ava" src={viewAva ?? user.photoURL} alt="user-ava"/>}
            <label>
              <input type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={onAddImage} />
              <img src={editIcon.src} alt="edit-icon"/>
            </label>
          </div>
          <div className="user-info">
            <div className="line">
              <span>Email:</span>
              <span>{user.email}</span>
            </div>
            <div className="line">
              <span>Name:</span>
              <input type="text" defaultValue={user.displayName ?? ''} name="displayName" disabled={!editMode.displayName} onBlur={onSaveField} />
              <button onClick={() => setEditMode({ ...editMode, displayName: true })}>
                {editMode.displayName ? 'OK' : <img src={editIcon.src} alt="edit-icon"/>}
              </button>
            </div>
            <div className="line">
              <span>Phone:</span>
              <input type="text" defaultValue={user.phoneNumber ?? ''} name="phoneNumber" disabled={!editMode.phoneNumber} onBlur={onSaveField} />
              <button onClick={() => setEditMode({ ...editMode, phoneNumber: true })}>
                {editMode.phoneNumber ? 'OK' : <img src={editIcon.src} alt="edit-icon"/>}
              </button>
            </div>
            <div className="line">
              <span>User ID:</span>
              <span>{user.uid}</span>
            </div>
          </div>
        </div>
        {msg && <Msg {...msg} />}
      </div>
      ) : (
        <SkeletonUserInfo />
    )
  )
}