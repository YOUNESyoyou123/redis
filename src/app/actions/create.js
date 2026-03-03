"use server";

import { redirect } from "next/navigation";
import { getClient } from "../lib/db";

export async function createBook(formData) {
  const client = await getClient();
  const { title, rating, author, blurb } = Object.fromEntries(formData);
  const idbook = Math.random().toString(36).substring(2, 9);
  await client.hSet(`book:${idbook}`, {
    title,
    rating,
    author,
    blurb,
  });
  redirect(`/`);
}
