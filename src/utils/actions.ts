"use server"
import { prisma } from "@/utils/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CreateTaskDTO } from "./dtos";
import { Status } from "@/generated/prisma";
// Server Action
// Create Task
export async function createTask({title, description}: CreateTaskDTO) {
  if (typeof title !== "string" || title.length < 2) return;
  if (!description || !description) return;
  try {
    
  } catch (error) {
    throw new Error("Error: " + error);
  }
  // revalidatePath("/");  => Commented Beacause Home Page Was Converted to Dynamic
  redirect("/");
}


// Delete Task 
export async function deleteTask(formData: FormData) {
  const id = formData.get("id")?.toString();
  if (!id) return;
  try {
    await prisma.task.delete({ where: { id: +id } });
  } catch (error) {
    throw new Error("Error: " + error);
  }
  // revalidatePath("/"); => Commented Beacause Home Page Was Converted to Dynamic
  redirect("/");
}

// Update Task 
export async function updateTask(formData: FormData) {
  const title = formData.get("title")?.toString();
  const description = formData.get("description")?.toString();
  const status = formData.get("status") as Status;
  const id = formData.get("id")?.toString();
  if (typeof title !== "string" || title.length < 2) return;
  if (typeof description !== "string" || description.length < 4) return;
  if (!status) return;
  if (typeof id !== "string") return;

  try {
    await prisma.task.update({ where: { id: +id }, data: { title, description, status } });
  } catch (error) {
    throw new Error("Error: " + error);
  }
  // revalidatePath("/");  => Commented Beacause Home Page Was Converted to Dynamic
  revalidatePath(`/task/${id}`);
  redirect(`/task/${id}`);
}

// export async function createTask(formData: FormData) {
//   // "use server";
//   const title = formData.get("title")?.toString();
//   const description = formData.get("description")?.toString();
//   if (!title || !description) return console.log("Required");
//   await prisma.task.create({ data: { title, description } });
//   revalidatePath("/");
//   redirect("/");
// }
