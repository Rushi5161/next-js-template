'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchUsersApi } from '@/services/users.service';

export function useUser() {
  const fetchUsers = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsersApi,
  });

  return {
    fetchUsers,
  };
}
