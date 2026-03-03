"use server";

import { getClient } from "../lib/db";

export async function fetchBooks() {
  try {
    const client = await getClient();
    const result = await client.hGetAll("book:*");
    return result || [];
  } catch (error) {
    console.error("Error fetching books:", error);
    return [];
  }
}
