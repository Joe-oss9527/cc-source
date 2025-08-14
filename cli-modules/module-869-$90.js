var $90 = E((fmA) => {
    Object.defineProperty(fmA, "__esModule", {
        value: !0
    });
    fmA.pluck = void 0;
    var irQ = CT();

    function nrQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = A.length;
        if (Q === 0) throw new Error("list of properties cannot be empty.");
        return irQ.map(function(Z) {
            var D = Z;
            for (var G = 0; G < Q; G++) {
                var F = D === null || D === void 0 ? void 0 : D[A[G]];
                if (typeof F !== "undefined") D = F;
                else return
            }
            return D
        })
    }
    fmA.pluck = nrQ
});