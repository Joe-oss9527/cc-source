var rV1 = E((Sr0) => {
    Object.defineProperty(Sr0, "__esModule", {
        value: !0
    });
    Sr0.SDKType = void 0;
    var Pr0 = {},
        Rp;
    Sr0.SDKType = {
        _get: (A) => {
            var B;
            return ((B = Pr0[A]) !== null && B !== void 0 ? B : "js-mono") + (Rp !== null && Rp !== void 0 ? Rp : "")
        },
        _setClientType(A, B) {
            Pr0[A] = B
        },
        _setBindingType(A) {
            if (!Rp || Rp === "-react") Rp = "-" + A
        }
    }
});