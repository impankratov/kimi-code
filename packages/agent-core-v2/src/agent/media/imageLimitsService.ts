import { ScopeActivation, registerScopedService } from '#/_base/di/scope';
import { IConfigService } from '#/app/config/config';
import { LifecycleScope } from '#/app/scopes';

import { IMAGE_SECTION } from './configSection';
import { MAX_IMAGE_EDGE_PX, READ_IMAGE_BYTE_BUDGET } from './image-compress';
import type { ImageConfig } from './imageConfig';
import { IImageLimitsService } from './imageLimits';

export class ImageLimitsService implements IImageLimitsService {
  declare readonly _serviceBrand: undefined;

  constructor(@IConfigService private readonly config: IConfigService) {}

  maxEdgePx(): number {
    return positiveIntOr(this.config.get<ImageConfig>(IMAGE_SECTION)?.maxEdgePx, MAX_IMAGE_EDGE_PX);
  }

  readByteBudget(): number {
    return positiveIntOr(this.config.get<ImageConfig>(IMAGE_SECTION)?.readByteBudget, READ_IMAGE_BYTE_BUDGET);
  }

  uploadByteBudget(): number | undefined {
    return positiveInt(this.config.get<ImageConfig>(IMAGE_SECTION)?.uploadByteBudget);
  }
}

function positiveIntOr(value: number | undefined, fallback: number): number {
  return positiveInt(value) ?? fallback;
}

function positiveInt(value: number | undefined): number | undefined {
  return value !== undefined && Number.isInteger(value) && value > 0 ? value : undefined;
}

registerScopedService(
  LifecycleScope.App,
  IImageLimitsService,
  ImageLimitsService,
  ScopeActivation.OnDemand,
  'media',
);
