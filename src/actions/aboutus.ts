'use server'

import { dbServer } from "@/api/firebase-server";
import { verifySession } from "@/api/adminAuthVerify";
import { AboutUsSectionType } from "@/types/firebase-data";
import { revalidatePath } from "next/cache";

// Server Actions для секции Про нас

export async function getAbout() {
  await verifySession();
  const dbRef = dbServer.ref('AboutUs');

  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return { error: 'DB path failed! AboutUs data not found.' };
  }

  return { data: snapshot.val() };

}

export async function updateAbout(data: AboutUsSectionType) {
  await verifySession();
  const dbRef = dbServer.ref('AboutUs');

  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return { error: 'DB path failed! AboutUs data not found.' };
  }

  await dbRef.update(data);

  revalidatePath('/');
  return { success: 'About Us Section updated successfully!' };

}