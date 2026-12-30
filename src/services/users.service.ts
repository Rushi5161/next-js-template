import type { IApiResponse, IUser } from '@/types';
import { axiosRequest } from './api.service';

export async function fetchUsersApi(): Promise<IApiResponse<IUser[]>> {
  return await axiosRequest<
    IUser[],
    undefined,
    { page: number; limit: number }
  >({
    endpoint: '/users',
  });
}
