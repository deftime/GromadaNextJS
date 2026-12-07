'use client'

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import clsx from "clsx";

import { ServiceType } from "@/types/firebase-data";
import { ImageManager } from "@/components/admin/ImageManager";
import { SkeletonEdit } from "@/components/admin/Skeletons";
import '@/styles/admin/edit.scss';
import { Msg } from "@/components/admin/Msg";

type ErrorsMsgType = {
  text: string;
  status: 'error' | 'success';
} | null

export default function ServiceEdit() {
  const router = useRouter();
  const { id } = useParams<{id: string}>();
  const [item, setItem] = useState<ServiceType | null>(null);
  const [msg, setMsg] = useState<ErrorsMsgType>(null);

  // Один раз получаем данные Итема или открываем пустую форму нового Итема
  useEffect(()=> {
    let ignore = false;

    if (id === 'new') {
      setItem({
        id: 'NEW',
        alias: '',
        order: 0,
        active: true,
        title: '',
        sub: '',
        desc: '',
        descList: '',
        imgBg: {
          url: '',
          storage: '',
        },
        imgIcon: {
          url: '',
          storage: '',
        },
      });
      return;
    }

    return () => {
      ignore = true;
    }

  }, [id])

  const handlerDelete = () => {
    if (!confirm('Are you sure, that you want to DELETE this service?')) return;
  }

  const handlerClose = () => {
    router.push('/admin/services');
  }

  // TODO: попробовать переделать под единую функцию - проверяем строку рефа и смотрим там icons
  // НЕ сломать загрузку картинок в Стор!
  const onBgUpdate = (url: string = '', ref: string = '') => {
    if (!item) return;
    setItem({ ...item, imgBg: {url: url, storage: ref} });
  }

  const onIconUpdate = (url: string = '', ref: string = '') => {
    if (!item) return;
    setItem({ ...item, imgIcon: {url: url, storage: ref} });
  }

  return (
    item ? (
      <div className={clsx("admin-edit", /* {'loading': isSubmitting || isImgPending} */)}>
        <div className="params-flex">
          <div className="param-block">
            <span>ID: </span>
            <span>{item.id}</span>
          </div>
          <div className="param-block">
            <span>Order: </span>
            <span>{item.order}</span>
          </div>
          <div className="param-block">
            <span>URL: </span>
            <span>/services/{item.alias}</span>
          </div>
        </div>
        <form action="#">
          <div className="single-picture-layout">
            <div className="pic-top">
              <ImageManager title={'Page background:'} imgUrl={item.imgBg.url} refTemplate={'images/serviceBg'} refString={item.imgBg.storage} onSuccess={onBgUpdate} />
              <ImageManager title={'List icon:'} imgUrl={item.imgIcon.url} refTemplate={'images/icons/service'} refString={item.imgIcon.storage} onSuccess={onIconUpdate} />
              <div className="core-side">
                <div className="edit-block">
                  <span>Alias:</span>
                  <input type="text" />
                </div>
                <div className="edit-block">
                  <span>Order:</span>
                  <input type="number" min={1} max={100} />
                </div>
                <div className="edit-block checkbox">
                  <label>
                    <input type="checkbox" />
                    <span className="box"></span>
                    <span className="label">Active</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="data-bot">
              <div className="edit-block">
                <span>Title:</span>
                <input type="text" />
              </div>
              <div className="edit-block">
                <span>Short sub-title:</span>
                <input type="text" />
              </div>
              <div className="edit-block">
                <span>Description:</span>
                <textarea />
              </div>
              <div className="edit-block">
                <span>Short description for list:</span>
                <textarea />
              </div>
            </div>
            <div className="edit-block btns">
              <div className="btn-msg">
                <button type="submit">{id === 'new' ? 'Create' : 'Save'}</button>
                {msg && <Msg msg={msg.text} status={msg.status} />}
              </div>
              <button type="button" className="warn" onClick={handlerClose}>Close</button>
              {id !== 'new' && <button type="button" className="warn" onClick={handlerDelete}>Delete</button>}
            </div>
          </div>
        </form>
      </div>
    ) : (
      <SkeletonEdit />
    )
  )
}