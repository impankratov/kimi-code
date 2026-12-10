import { createDecorator, type ServiceIdentifier } from '#/_base/di/instantiation';

export interface IImageLimitsService {
  readonly _serviceBrand: undefined;
  maxEdgePx(): number;
  readByteBudget(): number;
  uploadByteBudget(): number | undefined;
}

export const IImageLimitsService: ServiceIdentifier<IImageLimitsService> =
  createDecorator<IImageLimitsService>('imageLimitsService');
