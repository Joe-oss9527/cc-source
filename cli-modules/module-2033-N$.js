var N$ = E((CX) => {
    var VA8 = CX && CX.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        KA8 = CX && CX.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) VA8(B, A, Q)
        };
    Object.defineProperty(CX, "__esModule", {
        value: !0
    });
    CX.instance = CX.Gaxios = CX.GaxiosError = void 0;
    CX.request = HA8;
    var _UB = kUB();
    Object.defineProperty(CX, "Gaxios", {
        enumerable: !0,
        get: function() {
            return _UB.Gaxios
        }
    });
    var CA8 = oU0();
    Object.defineProperty(CX, "GaxiosError", {
        enumerable: !0,
        get: function() {
            return CA8.GaxiosError
        }
    });
    KA8(tU0(), CX);
    CX.instance = new _UB.Gaxios;
    async function HA8(A) {
        return CX.instance.request(A)
    }
});