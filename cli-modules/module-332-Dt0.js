var Dt0 = E((CN) => {
    var Vx9 = CN && CN.__createBinding || (Object.create ? function(A, B, Q, Z) {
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
        Kx9 = CN && CN.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) Vx9(B, A, Q)
        };
    Object.defineProperty(CN, "__esModule", {
        value: !0
    });
    CN.StatsigClient = void 0;
    var Zt0 = Qt0();
    CN.StatsigClient = Zt0.default;
    Kx9(Jy(), CN);
    __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ !== null && __STATSIG__ !== void 0 ? __STATSIG__ : {}), {
        StatsigClient: Zt0.default
    });
    CN.default = __STATSIG__
});