import { dbServer } from "@/api/firebase-server";
import { type AboutUsSectionType } from "@/types/firebase-data";

import { ErrorSection } from "@/sections/ErrorSection";
import { Title } from "@/components/Title";
import { BigNumber } from "@/components/BigNumber";
import { arrFromObject } from "@/utils/arrFromObject";

export async function AboutSection() {
  let data: AboutUsSectionType;
  let items: { num: string, sub: string }[] = [];

  const dbRef = dbServer.ref('AboutUs');
  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return <ErrorSection text="Ой, в цьому блоці щось не так! 😱 Помилка отримання данних." />;
  } else {
    data = snapshot.val();
    if (data.items) {
      items = arrFromObject(data.items);
    }
  }

  return (
    <section id="about" className="py-15 px-6 md:py-36 md:px-16 bg-[#FAFAF8]" aria-label="Про нас">
      <div className="max-w-6xl mx-auto text-center">

        <Title sup={"Адвокатське об'єднання"} title={data.title} />

        <div className="text-[16px] text-[#3D3229] opacity-85 leading-relaxed mb-8 md:text-xl">
          {data.toptext}
        </div>
        <div className="text-base text-[#3D3229] opacity-65 leading-relaxed md:text-lg">
          {data.bottext}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {items.map((item) => (
          <BigNumber key={item.num} value={item.num} label={item.sub} />
        ))}
      </div>
    </section>
  )
}