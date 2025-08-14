var fu0 = E((bu0) => {
    Object.defineProperty(bu0, "__esModule", {
        value: !0
    });

    function vK9(A) {
        return typeof A === "number" && isFinite(A)
    }

    function bK9(A, {
        startTimestamp: B,
        ...Q
    }) {
        if (B && A.startTimestamp > B) A.startTimestamp = B;
        return A.startChild({
            startTimestamp: B,
            ...Q
        })
    }
    bu0._startChild = bK9;
    bu0.isMeasurementValue = vK9
});