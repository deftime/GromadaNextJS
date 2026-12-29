'use client'

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import clsx from "clsx";

import { AboutUsSectionType } from "@/types/firebase-data";
import { arrFromObject } from "@/utils/arrFromObject";
import { getAbout, updateAbout } from "@/actions/aboutus";

import { SkeletonEdit } from "@/components/Skeletons";
import { type MsgProps, Msg } from "@/components/admin/Msg";
import '@/styles/admin/edit.scss';

type FormDataType = {
  title: string;
  topText: string;
  botText: string;
  items: {
    num: string;
    sub: string;
  }[];
}

export default function AboutUs() {
  const router = useRouter();
  const [msg, setMsg] = useState<MsgProps | null>(null);
  const [item, setItem] = useState<AboutUsSectionType | null>(null);
  const { register, handleSubmit, reset, control, formState: { isSubmitting } } = useForm<FormDataType>({
    defaultValues: {
      title: '',
      topText: '',
      botText: '',
      items: []
    }
  });
  const { fields, append, remove } = useFieldArray({control, name: 'items'});

  useEffect(() => {
    let ignore = false;

    getAbout().then(result => {
      if (result.data && !ignore) {
        setItem(result.data);

        let items: FormDataType['items'] = [];
        if (result.data.items) {
          items = arrFromObject(result.data.items);
        }

        reset({
          title: result.data.title,
          topText: result.data.toptext,
          botText: result.data.bottext,
          items: items
        })


      } else if (!ignore) {
        setMsg({ msg: 'Error get data. No data available!', status: 'error' });
      }
    })

    return () => {
      ignore = true;
    }

  }, [])

  const onSave = async (formData: FormDataType) => {
    if (!item) return;

    let items: { [p: string]: { num: string, sub: string } } | undefined = {};
    if (formData.items.length > 0) {
      for (let i= 0; i < formData.items.length; i++) {
        items[i] = formData.items[i];
      }
    } else {
      items = undefined;
    }

    let updateObject: AboutUsSectionType = {
      title: formData.title,
      toptext: formData.topText,
      bottext: formData.botText,
    }
    if (items) updateObject.items = items;

    try {
      const { error, success } = await updateAbout(updateObject);
      if (success) {
        setMsg({ msg: success, status: 'success' });
      } else if (error) {
        setMsg({ msg: error, status: 'error' });
      }
    } catch (error) {
      setMsg({ msg: 'Error with connection to DB!', status: 'error' });
      console.error(error);
    }

  }

  const handlerClose = () => {
    router.push('/admin');
  }

  return item ? (
      <div className={clsx("admin-edit", {'loading': isSubmitting})}>
        <div className="param-block"></div>
        <form action="#" onSubmit={handleSubmit(onSave)}>
          <div className="edit-block">
            <span>Section Title:</span>
            <input type="text" {...register('title')} />
          </div>
          <div className="edit-block">
            <span>Top Text:</span>
            <textarea {...register('topText')} />
          </div>
          <div className="edit-block">
            <span>Bot Text:</span>
            <textarea {...register('botText')} />
          </div>
          <fieldset className="edit-set">
            <div className="set-title">Items:</div>
            {fields.map((field, index) => (
              <div key={field.id} className="set-elem named">
                <div className="edit-block">
                  <span>Big Num:</span>
                  <input type="text" {...register(`items.${index}.num`)} />
                </div>
                <div className="edit-block">
                  <span>Sub Text:</span>
                  <input type="text" {...register(`items.${index}.sub`)} />
                </div>
                <button type="button" className="btn-add del" onClick={() => remove(index)}>-</button>
              </div>
            ))}
            <button type="button" className="btn-add add" onClick={ () => append({ num: '', sub: '' }) }>+</button>
          </fieldset>
          <div className="edit-block btns">
            <div className="btn-msg">
              <button type="submit">Save</button>
              {msg && <Msg {...msg} />}
            </div>
            <button type="button" className="warn" onClick={handlerClose}>Close</button>
          </div>
        </form>
      </div>
    ) : (
      <SkeletonEdit />
    )
}