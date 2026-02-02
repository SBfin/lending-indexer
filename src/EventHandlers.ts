/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  AdaptiveCurveIrm,
  AdaptiveCurveIrm_BorrowRateUpdate,
} from "generated";

AdaptiveCurveIrm.BorrowRateUpdate.handler(async ({ event, context }) => {
  const entity: AdaptiveCurveIrm_BorrowRateUpdate = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    event_id: event.params.id,
    avgBorrowRate: event.params.avgBorrowRate,
    rateAtTarget: event.params.rateAtTarget,
  };

  context.AdaptiveCurveIrm_BorrowRateUpdate.set(entity);
});
