'use client'

import { useState } from "react";
import '@/styles/admin/UserInfo.scss';

// Получаем данные тут или извне?
// Обновлять данные
// Обновлять и показывать фото

export function UserInfo() {
  const [userInfo, setUserInfo] = useState(); // ???

  return (
    <div className="user-block">
      <div className="ava"></div>
      <div className="user-info">
        <div className="line">
          <span>Name:</span>
          <span>Deffy</span>
        </div>
        <div className="line">
          <span>Email:</span>
          <span>deftime@gmail.com</span>
        </div>
        <div className="line">
          <span>Phone:</span>
          <span>0678380077</span>
        </div>
        <div className="line">
          <span>User ID:</span>
          <span>54616526521651561</span>
        </div>
      </div>
    </div>
  )
}