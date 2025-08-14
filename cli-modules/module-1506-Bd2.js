var Bd2 = E((em2) => {
    Object.defineProperty(em2, "__esModule", {
        value: !0
    });
    em2.serviceInstanceIdDetector = void 0;
    var DG6 = wP(),
        GG6 = W1("crypto");
    class tm2 {
        detect(A) {
            return {
                attributes: {
                    [DG6.SEMRESATTRS_SERVICE_INSTANCE_ID]: GG6.randomUUID()
                }
            }
        }
    }
    em2.serviceInstanceIdDetector = new tm2
});