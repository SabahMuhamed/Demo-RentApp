export async function login(data: any) {
  console.log("Login", data);

  // TODO:
  // return axios.post("/auth/login", data);

  return {
    success: true,
    token: "demo-token",
  };
}

export async function register(data: any) {
  console.log("Register", data);

  return {
    success: true,
  };
}