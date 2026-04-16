"use server";

import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function addNote(formData: FormData) {
  const content = formData.get("content") as string;
  
  if (!content || content.trim() === "") return;

  await db.insert(notes).values({ content });

  revalidatePath("/");
}

export async function deleteNote(id: number) {
  await db.delete(notes).where(eq(notes.id, id));
  
  revalidatePath("/");
}