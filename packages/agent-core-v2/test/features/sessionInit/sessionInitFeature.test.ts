import { beforeEach, describe, expect, it } from 'vitest';

import { ScopeActivation } from '#/_base/di/instantiation';
import { createScopedTestHost, stubPair, type ScopedTestServices } from '#/_base/di/test';
import { IBootstrapService } from '#/app/bootstrap/bootstrap';
import { IFeatureManager } from '#/app/feature/featureManager';
import { FeatureManagerService } from '#/app/feature/featureManagerService';
import { LifecycleScope } from '#/app/scopes';
import { IFeatureAssemblyService } from '#/features/featureAssembly';
import { FeatureAssemblyService } from '#/features/featureAssemblyService';
import {
    _clearFeatureRecipesForTests,
    registerFeature,
} from '#/features/featureRegistry';
import { ISessionInitService } from '#/features/sessionInit/sessionInit';
import { SessionInitFeature } from '#/features/sessionInit/sessionInitFeature';
import { IAgentLifecycleService } from '#/session/agentLifecycle/agentLifecycle';
import { ISessionSubagentService } from '#/session/subagent/subagent';
const scopedTestServices: ScopedTestServices = {
  app: (add) => {
    add(IFeatureManager, FeatureManagerService, ScopeActivation.OnScopeCreated, 'feature');
    add(IFeatureAssemblyService, FeatureAssemblyService, ScopeActivation.OnScopeCreated, 'features');
  },
};

describe('SessionInitFeature', () => {
  beforeEach(() => {
    _clearFeatureRecipesForTests();
    registerFeature(SessionInitFeature);
  });

  it('withdraws and restores the Session service with the Feature', async () => {
    const host = createScopedTestHost([], scopedTestServices);
    const session = host.child(LifecycleScope.Session, 'session-1', [
      stubPair(IAgentLifecycleService, {} as IAgentLifecycleService),
      stubPair(ISessionSubagentService, {} as ISessionSubagentService),
      stubPair(IBootstrapService, {} as IBootstrapService),
    ]);
    const manager = host.app.accessor.get(IFeatureManager);

    expect(session.accessor.get(ISessionInitService)).toBeDefined();

    await manager.unprovideUnit('sessionInit');
    await host.app.instantiation.cascade.whenIdle();
    expect(() => session.accessor.get(ISessionInitService)).toThrow();

    manager.provideUnit(SessionInitFeature);
    await host.app.instantiation.cascade.whenIdle();
    expect(session.accessor.get(ISessionInitService)).toBeDefined();

    host.dispose();
  });
});
