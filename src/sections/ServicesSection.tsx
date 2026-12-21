import { dbServer } from "@/api/firebase-server";
import { ServiceType } from "@/types/firebase-data";
import { arrFromObject } from "@/utils/arrFromObject";
import { sortByOrder } from "@/utils/sortByOrder";

import { Title } from "@/components/Title";
import { ServicePlate } from "@/components/ServicePlate";
import { ErrorSection } from "@/sections/ErrorSection";

const SERVICES = [
  {
    title: "Адмінистративні справи",
    desc: "Оскарження рішень органів державної виконавчої влади та органів місцевого самоврядування.",
    icon: '/img/admin.svg',
    url: '/services/administrativni-spravy',
  },
  {
    title: "Цивільні справи",
    desc: "Стягнення боргу, збитків, майнові спори, спадщина, медичні помилки, авторське право, торгова марка.",
    icon: '/img/civil.svg',
    url: '/services/civilni-spravy',
  },
  {
    title: "Господарські справи",
    desc: "Договори, банкрутство, корпоративні спори, тендери.",
    icon: '/img/gosp.svg',
    url: '/services/gospodarsky-spravy',
  },
  {
    title: "Військові справи",
    desc: "Мобілізація, ВЛК, контракти, соціальний захист військових.",
    icon: '/img/military.svg',
    url: '/services/vyiskovi-spravy',
  },
  {
    title: "Кримінальні справи",
    desc: "Підозра, затримання, обшук, досудове розслідування, судовий розгляд.",
    icon: '/img/criminal.svg',
    url: '/services/cryminalni-spravy',
  },
  {
    title: "Трудові та пенсійні справи",
    desc: "Незаконне звільнення, невиплата зарплати, занижена пенсія, трудові спори.",
    icon: '/img/deal.svg',
    url: '/services/trydovi-spravy',
  },
  {
    title: "Сімейні справи",
    desc: "Розлучення, аліменти, опіка, розділ майна.",
    icon: '/img/family.svg',
    url: '/services/symeini-spravy',
  },
  {
    title: "Кредитні справи",
    desc: "Реструктуризація боргів, банкрутство, спори з банками.",
    icon: '/img/credit.svg',
    url: '/services/creditni-spravy',
  },
]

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
            if (service.active) return <ServicePlate key={service.title} icon={service.imgIcon.url} title={service.title} desc={service.desc} link={'/services/' + service.alias}/>
          })}
        </div>
      </div>
    </section>
  )
}