var nw1 = E((jxA) => {
    Object.defineProperty(jxA, "__esModule", {
        value: !0
    });
    jxA.captureError = jxA.errorContext = void 0;
    var SxA = Ha(),
        zg = null;

    function pgQ(A) {
        if (SxA.config.useDeprecatedSynchronousErrorHandling) {
            var B = !zg;
            if (B) zg = {
                errorThrown: !1,
                error: null
            };
            if (A(), B) {
                var Q = zg,
                    Z = Q.errorThrown,
                    D = Q.error;
                if (zg = null, Z) throw D
            }
        } else A()
    }
    jxA.errorContext = pgQ;

    function igQ(A) {
        if (SxA.config.useDeprecatedSynchronousErrorHandling && zg) zg.errorThrown = !0, zg.error = A
    }
    jxA.captureError = igQ
});