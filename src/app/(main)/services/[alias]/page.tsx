import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { TopServiceSection } from "@/sections/TopServiceSection";
import { ListFeaturesSection } from "@/sections/ListFeaturesSection";
import { ActivityGridSection } from "@/sections/ActivityGridSection";
import { dbServer } from "@/api/firebase-server";
import { ServiceType } from "@/types/firebase-data";
import { arrFromObject } from "@/utils/arrFromObject";

type Feature = string[];

type Activity = {
  category: string;
  title: string;
  text: string;
  isPopuped: boolean;
}[];

export default async function ServicePage({ params }: { params: Promise<{ alias: string }> }) {
  const { alias } = await params;

  let data: ServiceType;
  let features: Feature = [];
  let activities: Activity = [];

  try {
    const snapshot = await dbServer.ref('Services').child(alias).once('value');
    data = snapshot.val();
    if (data.features) {
      features = arrFromObject(data.features);
    }
    if (data.activities) {
      activities = arrFromObject(data.activities);
    }
  } catch (error) {
    return notFound();
  }

  // TODO: Исправить вероятность пустой строки в пропсе картинки
  // TODO: Подправить появление попапа на фронте
  // TODO: Вывести список услуг

  return (
    <>
      <TopServiceSection title={data.title} sub={data.sub} desc={data.desc} img={data.imgBg.url} />
      <ListFeaturesSection list={features} />
      <ActivityGridSection activities={activities} />
    </>
  )
}