import * as api from '../services';

export async function signupController(data) {
  return api.signup(data);
}

export async function loginController(data) {
  return api.login(data);
}
