import assert from "assert";
import { 
  TestHelpers,
  AdaptiveCurveIrm_BorrowRateUpdate
} from "generated";
const { MockDb, AdaptiveCurveIrm } = TestHelpers;

describe("AdaptiveCurveIrm contract BorrowRateUpdate event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for AdaptiveCurveIrm contract BorrowRateUpdate event
  const event = AdaptiveCurveIrm.BorrowRateUpdate.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("AdaptiveCurveIrm_BorrowRateUpdate is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await AdaptiveCurveIrm.BorrowRateUpdate.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualAdaptiveCurveIrmBorrowRateUpdate = mockDbUpdated.entities.AdaptiveCurveIrm_BorrowRateUpdate.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedAdaptiveCurveIrmBorrowRateUpdate: AdaptiveCurveIrm_BorrowRateUpdate = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      id: event.params.id,
      avgBorrowRate: event.params.avgBorrowRate,
      rateAtTarget: event.params.rateAtTarget,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualAdaptiveCurveIrmBorrowRateUpdate, expectedAdaptiveCurveIrmBorrowRateUpdate, "Actual AdaptiveCurveIrmBorrowRateUpdate should be the same as the expectedAdaptiveCurveIrmBorrowRateUpdate");
  });
});
