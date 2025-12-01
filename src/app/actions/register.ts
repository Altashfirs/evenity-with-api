const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

export async function registerAction(prevState: any, formData: FormData) {
  await delay(2000);
  return { success: true, message: "Register success" }
}
