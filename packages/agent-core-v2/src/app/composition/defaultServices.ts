import type { ScopedServices } from '#/_base/di/scope';
import { LifecycleScope } from '#/app/scopes';

import { agentServices } from './agentServices';
import { appServices } from './appServices';
import { sessionServices } from './sessionServices';

export const defaultScopedServices: Readonly<Record<LifecycleScope, ScopedServices>> = {
  [LifecycleScope.App]: appServices,
  [LifecycleScope.Session]: sessionServices,
  [LifecycleScope.Agent]: agentServices,
};
