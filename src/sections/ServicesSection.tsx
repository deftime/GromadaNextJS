import { dbServer } from "@/api/firebase-server";
import { ServiceType } from "@/types/firebase-data";
import { arrFromObject } from "@/utils/arrFromObject";
import { sortByOrder } from "@/utils/sortByOrder";

import { Title } from "@/components/Title";
import { ServicePlate } from "@/components/ServicePlate";
import { ErrorSection } from "@/sections/ErrorSection";

export async function ServicesSection() {
  let readyData: ServiceType[];
  try {
    const snapshot = await dbServer.ref('Services').once('value');
    const unsortedData: ServiceType[] = arrFromObject(snapshot.val());
    readyData = sortByOrder(unsortedData);
  } catch (error) {
    console.log(error);
    return <ErrorSection text="Ой, в цьому блоці щось не так! 😱 Помилка отримання данних." />;
  }

  // TODO: Оптимизировать вывод активных элементов: проверка активности на этапе подготовки массива и сбор только активных. Если масив пуст - секция НЕ выводится.

  return (
    <section id="services" className="py-24 px-8 bg-[#FAFAF8] md:py-36 md:px-16" aria-label="Наші послуги">
      <div className="max-w-5xl mx-auto">

        <Title sup={'Правова допомога'} title={'Наші послуги'} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {readyData.map((service) => {
            if (service.active) return <ServicePlate key={service.title} icon={service.imgIcon.url} title={service.title} desc={service.descList} link={'/services/' + service.alias}/>
          })}
        </div>
      </div>
    </section>
  )
}