import Link from "next/link";

import { verifySession } from "@/api/adminAuthVerify";
import { dbServer } from "@/api/firebase-server";
import { ServiceType } from "@/types/firebase-data";
import { arrFromObject } from "@/utils/arrFromObject";
import { sortByOrder } from "@/utils/sortByOrder";
import { Item } from "@/components/admin/Item";
import '@/styles/admin/ServicePage.scss';

// TODO:
// Заблокировать смену алиаса, указываем его ТОЛЬКО при создании Услуги

export default async function Services() {
  await verifySession();
  const snapshot = await dbServer.ref('Services').once('value');
  const unsortedData: ServiceType[] = arrFromObject(snapshot.val());
  const readyData: ServiceType[] = sortByOrder(unsortedData);

  return (
    <div className="admin-list service-page">
      <div className="admin-list-head">
        <div className="num">#</div>
        <div className="title">Title</div>
        <div className="side-zone">
          <span className="list-status">Alias</span>
          <span className="list-order">Order</span>
          <span className="list-order">Active</span>
          <span>ID</span>
        </div>
      </div>
      {readyData.length > 0 ? (
        <>
          {readyData.map((item, index) => (
            <Item key={item.id} num={index + 1} title={item.title} href={`services/${item.id}/?alias=${item.alias}`} id={item.id} isDisabled={!item.active}
                  options={[item.alias, item.order.toString(), item.active ? '✔' : '✖',]}/>
          ))}
          <Link href="/admin/services/new" className="btn-admin">Add new Service</Link>
        </>
      ) : (
        <div className="admin-no-data">No Services items</div>
      )}
    </div>
  )
}