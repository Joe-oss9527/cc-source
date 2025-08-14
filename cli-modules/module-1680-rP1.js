var rP1 = E((gt2) => {
    Object.defineProperty(gt2, "__esModule", {
        value: !0
    });
    gt2.restrictControlPlaneStatusCode = rE6;
    var zM = b6(),
        sE6 = [zM.Status.OK, zM.Status.INVALID_ARGUMENT, zM.Status.NOT_FOUND, zM.Status.ALREADY_EXISTS, zM.Status.FAILED_PRECONDITION, zM.Status.ABORTED, zM.Status.OUT_OF_RANGE, zM.Status.DATA_LOSS];

    function rE6(A, B) {
        if (sE6.includes(A)) return {
            code: zM.Status.INTERNAL,
            details: `Invalid status from control plane: ${A} ${zM.Status[A]} ${B}`
        };
        else return {
            code: A,
            details: B
        }
    }
});