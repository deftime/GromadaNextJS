'use client'

import { useEffect, useState, useTransition } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import clsx from "clsx";

import { deleteObject, ref } from "firebase/storage";
import { storage } from "@/api/firebase-client";
import { ServiceType } from "@/types/firebase-data";
import { ServiceObject } from "@/types/classes";
import { latinFromCyr } from "@/utils/latinFromCyr";
import { getService, createService, updateService, deleteService } from "@/actions/services";

import { ImageManager } from "@/components/admin/ImageManager";
import { SkeletonEdit } from "@/components/admin/Skeletons";
import { Msg } from "@/components/admin/Msg";
import '@/styles/admin/edit.scss';

type FormDataType = {
  alias: string;
  order: number;
  active: boolean;
  title: string;
  sub: string;
  desc: string;
  descList: string;

  // + features & activities

}

type ErrorsMsgType = {
  text: string;
  status: 'error' | 'success';
} | null

export default function ServiceEdit() {
  const router = useRouter();
  const { id } = useParams<{id: string}>(); // Берем ID из URL
  const params = useSearchParams(); // Берем алиас из параметров URL
  const [ isImgPending, startTransition ] = useTransition();
  const [item, setItem] = useState<ServiceType | null>(null);
  const [msg, setMsg] = useState<ErrorsMsgType>(null);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormDataType>({
    defaultValues: {
      alias: '',
      order: 0,
      active: true,
      title: '',
      sub: '',
      desc: '',
      descList: '',

      // + features & activities

    }
  });

  // Один раз получаем данные Итема или открываем пустую форму нового Итема
  useEffect(()=> {
    let ignore = false;
    const alias = params.get('alias');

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

    alias && getService(alias).then(result => {
      if (result.data && !ignore) {
        setItem(result.data);
        reset({
          alias: alias,
          order: result.data.order,
          active: result.data.active,
          title: result.data.title,
          sub: result.data.sub,
          desc: result.data.desc,
          descList: result.data.descList,

          // + features & activities

        })
      } else if (!ignore) {
        setMsg({ text: 'Error get data. No data available!', status: 'error' });
      }
    }).catch (error => {
      console.error(error);
    })

    return () => {
      ignore = true;
    }

  }, [id])

  const onSaveCreate = async (formData: FormDataType) => {
    if (!item) return;
    if (id === 'new') {

      // + features & activities
      // Проверяем заполнение features & activities и правильно передаем их в конструктор
      // ВАРИАНТ - не делать их опциональными в базе, а создавать всегда, но если нет - пустые строки

      // Если мы сами не вписали алиас вручную - генерируем его из заголовка
      let alias = formData.alias.trim() === '' ? latinFromCyr(formData.title) : formData.alias;

      const sr = new ServiceObject(formData.title, formData.sub, formData.desc, formData.descList, item.imgBg.url, item.imgBg.storage, item.imgIcon.url, item.imgIcon.storage, alias, formData.order, formData.active, undefined, undefined);
      try {
        const { error, success } = await createService({...sr});
        if (success) {
          setMsg({ text: success, status: 'success' });
          router.push(`/admin/services`);
        } else if (error) {
          setMsg({ text: error, status: 'error' });
        }
      } catch (error) {
        setMsg({ text: 'Error save data! Wrong data or connection failed.', status: 'error' });
        console.log(error);
      }

    } else {

      try {
        const { success, error } = await updateService({
          title: formData.title,
          sub: formData.sub,
          desc: formData.desc,
          descList: formData.descList,
          id: id,
          alias: formData.alias,
          order: formData.order,
          active: formData.active,
          imgBg: {
            url: item.imgBg.url,
            storage: item.imgBg.storage,
          },
          imgIcon: {
            url: item.imgIcon.url,
            storage: item.imgIcon.storage,
          }

          // + features & activities

        });
        if (success) {
          setMsg({ text: success, status: 'success' });
        } else if (error) {
          setMsg({ text: error, status: 'error' });
        }
      } catch (error) {
        setMsg({ text: 'Error save data! Wrong data or connection failed.', status: 'error' });
        console.log(error);
      }

    }
  }

  const handlerDelete = async () => {
    if (!item) return;
    if (!confirm('Are you sure, that you want to DELETE this service?')) return;

    startTransition(async () => {
      try {
        if (item.imgBg.storage) {
          const picRef = ref(storage, item.imgBg.storage);
          await deleteObject(picRef);
        }
        if (item.imgIcon.storage) {
          const picRef = ref(storage, item.imgIcon.storage);
          await deleteObject(picRef);
        }
        const result = await deleteService(item.alias);
        if (result && result.error) {
          setMsg({ text: result.error, status: 'error' });
        } else {
          setMsg({ text: 'Service deleted!', status: 'success' });
          router.push('/admin/services');
        }
      } catch {
        setMsg({ text: 'Delete failed! General connection error.', status: 'error' });
      }
    })

  }

  const handlerClose = async () => {
    if (!item) return;
    if (id !== 'new') return router.push('/admin/services');

    startTransition(async () => {
      try {
        if (item.imgBg.storage) {
          const picRef = ref(storage, item.imgBg.storage);
          await deleteObject(picRef);
        }
        if (item.imgIcon.storage) {
          const picRef = ref(storage, item.imgIcon.storage);
          await deleteObject(picRef);
        }
        router.push('/admin/services');
      } catch {
        setMsg({ text: 'Close failed! Error with deleting non-usable image', status: 'error' });
      }
    })

  }

  const onImageUpdate = (url: string, ref: string) => {
    if (!item) return;
    const checkRef = ref.split('/');
    if (!url) {
      checkRef[1] === 'icons' ? setItem({ ...item, imgIcon: {url: '', storage: ''} }) : setItem({ ...item, imgBg: {url: '', storage: ''} });
    } else {
      checkRef[1] === 'icons' ? setItem({ ...item, imgIcon: {url: url, storage: ref} }) : setItem({ ...item, imgBg: {url: url, storage: ref} });
    }
  }

  return (
    item ? (
      <div className={clsx("admin-edit", {'loading': isSubmitting || isImgPending})}>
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
            {id !== 'new' && <a href={`/services/${item.alias}`} className="btn-mini" target="_blank">Open</a>}
          </div>
        </div>
        <form action="#" onSubmit={handleSubmit(onSaveCreate)}>
          <div className="single-picture-layout">
            <div className="pic-top">
              <ImageManager title={'Page background:'} imgUrl={item.imgBg.url} refTemplate={'images/serviceBg'} refString={item.imgBg.storage} onSuccess={onImageUpdate} />
              <ImageManager title={'List icon:'} imgUrl={item.imgIcon.url} refTemplate={'images/icons/service'} refString={item.imgIcon.storage} onSuccess={onImageUpdate} />
              <div className="core-side">
                <div className="edit-block">
                  <span>Alias:</span>
                  <input type="text" {...register('alias')} disabled={id !== 'new'} />
                  <Msg msg="Optional. If left blank - will be generated automatically." status="info" />
                </div>
                <div className="edit-block">
                  <span>Order:</span>
                  <input type="number" min={1} max={100} {...register('order')} />
                </div>
                <div className="edit-block checkbox">
                  <label>
                    <input type="checkbox" {...register('active')} />
                    <span className="box"></span>
                    <span className="label">Active</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="data-bot">
              <div className="edit-block">
                <span>Title:</span>
                <input type="text" {...register('title')} />
              </div>
              <div className="edit-block">
                <span>Short sub-title:</span>
                <input type="text" {...register('sub')} />
              </div>
              <div className="edit-block">
                <span>Description:</span>
                <textarea {...register('desc')} />
              </div>
              <div className="edit-block">
                <span>Short description for list:</span>
                <textarea {...register('descList')} />
              </div>
              <fieldset className="edit-set">
                <div className="set-title">Features:</div>
                <div className="set-elem">
                  <div className="edit-block">
                    <input type="text" />
                  </div>
                  <button type="button" className="btn-add del">-</button>
                </div>
                <div className="set-elem">
                  <div className="edit-block">
                    <input type="text" />
                  </div>
                  <button type="button" className="btn-add del">-</button>
                </div>
                <button type="button" className="btn-add add">+</button>
              </fieldset>
              <fieldset className="edit-set">
                <div className="set-title">Activities:</div>
                <div className="set-elem named">
                  <div className="edit-block">
                    <span>Category:</span>
                    <input type="text" />
                  </div>
                  <div className="edit-block">
                    <span>Title:</span>
                    <input type="text" />
                  </div>
                  <div className="edit-block">
                    <span>Description:</span>
                    <textarea />
                  </div>
                  <div className="edit-block checkbox">
                    <label>
                      <input type="checkbox" />
                      <span className="box"></span>
                      <span className="label">Popup (Show details of activity)</span>
                    </label>
                  </div>
                  <button type="button" className="btn-add del">-</button>
                </div>
                <button type="button" className="btn-add add">+</button>
              </fieldset>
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