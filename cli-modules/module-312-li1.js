var li1 = E((or0) => {
    Object.defineProperty(or0, "__esModule", {
        value: !0
    });
    or0.SDKFlags = void 0;
    var rr0 = {};
    or0.SDKFlags = {
        setFlags: (A, B) => {
            rr0[A] = B
        },
        get: (A, B) => {
            var Q, Z;
            return (Z = (Q = rr0[A]) === null || Q === void 0 ? void 0 : Q[B]) !== null && Z !== void 0 ? Z : !1
        }
    }
});