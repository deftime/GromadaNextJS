'use server'

import { verifySession } from "@/api/adminAuthVerify";
import { authServer } from "@/api/firebase-server";

// Server Actions для внутренних данных админки

type UpdateDataType = {
  displayName?: string,
  phoneNumber?: string,
  photoURL?: string,
}

export async function updateUser(data: UpdateDataType) {
  const session = await verifySession();

  try {
    await authServer.updateUser(session.uid, data);
    return { success: 'User data updated successfully.' };
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message }
    } else {
      return { error: 'User data update failed! Action error.' }
    }
  }

}