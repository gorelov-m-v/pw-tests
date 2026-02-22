import { BaseApi } from './base.api.js';
import type { ApiEnvelope, User, UserWithToken, RegisterPayload, LoginPayload } from '../types/index.js';

export class UsersApi extends BaseApi {
  async register(payload: RegisterPayload): Promise<ApiEnvelope<User>> {
    return this.post<User>('users/register', { form: { ...payload } });
  }

  async login(payload: LoginPayload): Promise<ApiEnvelope<UserWithToken>> {
    const res = await this.post<UserWithToken>('users/login', { form: { ...payload } });
    if (res.success) {
      this.setToken(res.data.token);
    }
    return res;
  }

  async deleteAccount(): Promise<ApiEnvelope<unknown>> {
    return this.delete('users/delete-account');
  }
}
