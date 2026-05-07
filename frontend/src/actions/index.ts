export async function doLogout() {
  await signOut({ redirectTo: "/" });
}