import { beforeEach, describe, expect, it } from 'vitest';

import { ScopeActivation } from '#/_base/di/instantiation';
import { createScopedTestHost, type ScopedTestServices } from '#/_base/di/test';
import { IFeatureManager } from '#/app/feature/featureManager';
import { FeatureManagerService } from '#/app/feature/featureManagerService';
import { IFeatureAssemblyService } from '#/features/featureAssembly';
import { FeatureAssemblyService } from '#/features/featureAssemblyService';
import {
    _clearFeatureRecipesForTests,
    registerFeature,
} from '#/features/featureRegistry';
import { GoalFeature } from '#/features/goal/goalFeature';
const scopedTestServices: ScopedTestServices = {
  app: (add) => {
    add(IFeatureManager, FeatureManagerService, ScopeActivation.OnScopeCreated, 'feature');
    add(IFeatureAssemblyService, FeatureAssemblyService, ScopeActivation.OnScopeCreated, 'features');
  },
};

describe('GoalFeature', () => {
  beforeEach(() => {
    _clearFeatureRecipesForTests();
    registerFeature(GoalFeature);
  });

  it('assembles a named, introspectable goal unit', () => {
    const host = createScopedTestHost([], scopedTestServices);
    const manager = host.app.accessor.get(IFeatureManager);
    expect(manager.units().map((unit) => unit.name)).toContain('goal');
    host.dispose();
  });

  it('retracts the goal runtime contribution with the Feature', async () => {
    const host = createScopedTestHost([], scopedTestServices);
    const manager = host.app.accessor.get(IFeatureManager);

    await manager.unprovideUnit('goal');
    await host.app.instantiation.cascade.whenIdle();
    expect(manager.units().map((unit) => unit.name)).not.toContain('goal');

    manager.provideUnit(GoalFeature);
    await host.app.instantiation.cascade.whenIdle();
    expect(manager.units().map((unit) => unit.name)).toContain('goal');

    host.dispose();
  });
});
