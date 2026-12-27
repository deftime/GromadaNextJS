'use client'

import { type ChangeEvent, useContext, useState } from "react";

import { Auth } from "@/components/admin/AuthClientProvider";
import { updateUser } from "@/actions/admin";

import { type MsgProps, Msg } from '@/components/admin/Msg'
import { SkeletonUserInfo } from "@/components/Skeletons";
import editIcon from '@/assets/edit.svg';
import '@/styles/admin/UserInfo.scss';

// Обновлять и показывать фото

// TODO: Объеденить функцию сохранение с полей, определять поле которые сохраняем

type EditType = {
  name: boolean,
  phone: boolean,
}

export function UserInfo() {
  const [editMode, setEditMode] = useState<EditType>({ name: false, phone: false});
  const [msg, setMsg] = useState<MsgProps | null>(null);
  const user = useContext(Auth);

  const onSaveName = async (event: ChangeEvent<HTMLInputElement>) => {
    setMsg(null);
    const result = await updateUser({ displayName: event.target.value });
    if (!result.error) {
      setEditMode({ ...editMode, name: false });
      user && user !== 'checking' && await user?.reload();
    } else {
      console.log(result.error);
      setMsg({ msg: result.error, status: 'error' });
    }
  }

  const onSavePhone = async (event: ChangeEvent<HTMLInputElement>) => {
    setMsg(null);
    const result = await updateUser({ phoneNumber: event.target.value });
    if (!result.error) {
      setEditMode({ ...editMode, phone: false });
      user && user !== 'checking' && await user?.reload();
    } else {
      console.log(result.error);
      setMsg({ msg: result.error, status: 'error' });
    }
  }

  return (
    user && user !== 'checking' ? (
      <div className="user-block">
        <div className="title">Administrator:</div>
        <div className="inner">
          <div className="ava-box">
            <span>{user.email && user.email[0]}</span>
            {user.photoURL && <img className="ava" src={user.photoURL} alt="user-ava"/>}
            <label>
              <input type="file" accept="image/*" />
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
              <input type="text" defaultValue={user.displayName ?? ''} disabled={!editMode.name} onBlur={onSaveName} />
              <button onClick={() => setEditMode({ ...editMode, name: true })}>
                {editMode.name ? 'OK' : <img src={editIcon.src} alt="edit-icon"/>}
              </button>
            </div>
            <div className="line">
              <span>Phone:</span>
              <input type="text" defaultValue={user.phoneNumber ?? ''} disabled={!editMode.phone} onBlur={onSavePhone} />
              <button onClick={() => setEditMode({ ...editMode, phone: true })}>
                {editMode.phone ? 'OK' : <img src={editIcon.src} alt="edit-icon"/>}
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