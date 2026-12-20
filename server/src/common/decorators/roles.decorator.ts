import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/** Mark a route as admin-only, e.g. @Roles('admin') */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
