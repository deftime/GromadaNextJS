'use server'

import { revalidatePath } from "next/cache";
import { verifySession } from "@/api/adminAuthVerify";
import { dbServer } from "@/api/firebase-server";
import { ServiceType } from "@/types/firebase-data";

// Server Action функции для Services

export async function getService(alias: string) {
  await verifySession();
  const dbRef = dbServer.ref(`Services/${alias}`);

  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return { error: 'DB path failed! Service not found.' };
  }

  return { data: snapshot.val() };
}

export async function updateService(data: ServiceType) {
  await verifySession();
  const dbRef = dbServer.ref(`Services/${data.alias}`);

  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return { error: 'DB path failed! Service not found.' };
  }

  await dbRef.update(data);

  revalidatePath('/');
  return { success: 'Service updated successfully!' };
}

export async function createService(data: ServiceType) {
  await verifySession();
  const dbRef = dbServer.ref(`Services/${data.alias}`);

  const snapshot = await dbRef.once('value');
  if (snapshot.exists()) {
    return { error: 'DB path failed! Service ALREADY exists.' };
  }

  await dbRef.set(data);

  revalidatePath('/');
  return { success: 'Service created successfully!' };
}

export async function deleteService(alias: string) {
  await verifySession();
  const dbRef = dbServer.ref(`Services/${alias}`);

  const snapshot = await dbRef.once('value');
  if (!snapshot.exists()) {
    return { error: 'DB path failed! Service not found.' };
  }

  revalidatePath('/');
  await dbRef.remove();
}