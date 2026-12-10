import { describe, expect, it } from 'vitest';

import { IMAGE_SECTION } from '#/agent/media/configSection';
import { MAX_IMAGE_EDGE_PX, READ_IMAGE_BYTE_BUDGET } from '#/agent/media/image-compress';
import { ImageLimitsService } from '#/agent/media/imageLimitsService';

import { stubConfigService } from '../../app/config/stubs';

describe('ImageLimitsService', () => {
  it('falls back to the built-in limits when the image section is unset', () => {
    const limits = new ImageLimitsService(stubConfigService());

    expect(limits.maxEdgePx()).toBe(MAX_IMAGE_EDGE_PX);
    expect(limits.readByteBudget()).toBe(READ_IMAGE_BYTE_BUDGET);
  });

  it('resolves the configured longest-edge ceiling and read byte budget', () => {
    const limits = new ImageLimitsService(
      stubConfigService({ [IMAGE_SECTION]: { maxEdgePx: 1500, readByteBudget: 128 * 1024 } }),
    );

    expect(limits.maxEdgePx()).toBe(1500);
    expect(limits.readByteBudget()).toBe(128 * 1024);
  });

  it('reads the current config on every call so section changes apply without a restart', () => {
    const sections: Record<string, unknown> = {};
    const limits = new ImageLimitsService(stubConfigService(sections));
    expect(limits.maxEdgePx()).toBe(MAX_IMAGE_EDGE_PX);

    sections[IMAGE_SECTION] = { maxEdgePx: 1500 };
    expect(limits.maxEdgePx()).toBe(1500);

    sections[IMAGE_SECTION] = {};
    expect(limits.maxEdgePx()).toBe(MAX_IMAGE_EDGE_PX);
  });

  it.each([0, -5, 1.5])('ignores the non-positive-integer value %s', (value) => {
    const limits = new ImageLimitsService(
      stubConfigService({ [IMAGE_SECTION]: { maxEdgePx: value, readByteBudget: value } }),
    );

    expect(limits.maxEdgePx()).toBe(MAX_IMAGE_EDGE_PX);
    expect(limits.readByteBudget()).toBe(READ_IMAGE_BYTE_BUDGET);
  });

  it('leaves uploads unbounded when neither byte budget is configured', () => {
    const limits = new ImageLimitsService(stubConfigService({ [IMAGE_SECTION]: { maxEdgePx: 1500 } }));

    expect(limits.uploadByteBudget()).toBeUndefined();
  });

  it('leaves uploads unbounded even when an inline read byte budget is configured', () => {
    const limits = new ImageLimitsService(stubConfigService({ [IMAGE_SECTION]: { readByteBudget: 128 * 1024 } }));

    expect(limits.uploadByteBudget()).toBeUndefined();
    expect(limits.readByteBudget()).toBe(128 * 1024);
  });

  it('prefers the configured upload byte budget over the read byte budget', () => {
    const limits = new ImageLimitsService(
      stubConfigService({ [IMAGE_SECTION]: { readByteBudget: 128 * 1024, uploadByteBudget: 1024 * 1024 } }),
    );

    expect(limits.uploadByteBudget()).toBe(1024 * 1024);
    expect(limits.readByteBudget()).toBe(128 * 1024);
  });

  it.each([0, -5, 1.5])('ignores the non-positive-integer upload byte budget %s', (value) => {
    const limits = new ImageLimitsService(stubConfigService({ [IMAGE_SECTION]: { uploadByteBudget: value } }));

    expect(limits.uploadByteBudget()).toBeUndefined();
  });
});
