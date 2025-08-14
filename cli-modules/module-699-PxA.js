var PxA = E((OxA) => {
    Object.defineProperty(OxA, "__esModule", {
        value: !0
    });
    OxA.createNotification = OxA.nextNotification = OxA.errorNotification = OxA.COMPLETE_NOTIFICATION = void 0;
    OxA.COMPLETE_NOTIFICATION = function() {
        return iw1("C", void 0, void 0)
    }();

    function ugQ(A) {
        return iw1("E", void 0, A)
    }
    OxA.errorNotification = ugQ;

    function mgQ(A) {
        return iw1("N", A, void 0)
    }
    OxA.nextNotification = mgQ;

    function iw1(A, B, Q) {
        return {
            kind: A,
            value: B,
            error: Q
        }
    }
    OxA.createNotification = iw1
});