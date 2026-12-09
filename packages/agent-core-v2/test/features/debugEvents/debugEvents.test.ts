import { beforeEach, describe, expect, it } from 'vitest';

import { ScopeActivation } from '#/_base/di/instantiation';
import { collectScopedServices } from '#/_base/di/scope';
import { createScopedTestHost, type ScopedTestServices } from '#/_base/di/test';
import { appServices } from '#/app/composition/appServices';
import { IFeatureManager } from '#/app/feature/featureManager';
import { FeatureManagerService } from '#/app/feature/featureManagerService';
import { LifecycleScope } from '#/app/scopes';
import { IFeatureAssemblyService } from '#/features/featureAssembly';
import { FeatureAssemblyService } from '#/features/featureAssemblyService';
import {
  _clearFeatureRecipesForTests,
  registerFeature,
} from '#/features/featureRegistry';

import { IDebugEventsService } from '#/features/debugEvents/debugEvents';
import { DebugEventsFeature } from '#/features/debugEvents/debugEventsFeature';

const scopedTestServices: ScopedTestServices = {
  app: (add) => {
    add(IFeatureManager, FeatureManagerService, ScopeActivation.OnScopeCreated, 'feature');
    add(IFeatureAssemblyService, FeatureAssemblyService, ScopeActivation.OnScopeCreated, 'features');
  },
};

describe('DebugEventsFeature — App-scope introspection service', () => {
  beforeEach(() => {
    _clearFeatureRecipesForTests();
    registerFeature(DebugEventsFeature);
  });

  it('contributes IDebugEventsService at App scope outside the composition service list', async () => {
    expect(
      collectScopedServices(LifecycleScope.App, appServices).some(
        (entry) => entry.id.toString() === 'debugEventsService',
      ),
    ).toBe(false);

    const host = createScopedTestHost([], scopedTestServices);
    const manager = host.app.accessor.get(IFeatureManager);
    expect(manager.units().map((unit) => unit.name)).toContain('debugEvents');
    expect(
      manager
        .contributedServices()
        .some((entry) => entry.scope === LifecycleScope.App && entry.id === IDebugEventsService),
    ).toBe(true);

    const result = host.app.accessor.get(IDebugEventsService).subscriptions();
    expect(result).toMatchObject({
      subscriptions: expect.any(Array),
      buses: expect.any(Array),
    });

    await manager.unprovideUnit('debugEvents');
    await host.app.instantiation.cascade.whenIdle();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(() => host.app.accessor.get(IDebugEventsService)).toThrow();
    expect(
      manager
        .contributedServices()
        .some((entry) => entry.scope === LifecycleScope.App && entry.id === IDebugEventsService),
    ).toBe(false);
    host.dispose();
  });
});
