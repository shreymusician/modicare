import { auth } from "@/lib/auth";
import { ApiError } from "@/lib/api-error";

export async function requireUser() {
  const session = await auth();
  if (!session?.user) {
    throw new ApiError(401, "You must be logged in.");
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireUser();
  if (session.user.role !== "ADMIN") {
    throw new ApiError(403, "Admin access required.");
  }
  return session;
}
