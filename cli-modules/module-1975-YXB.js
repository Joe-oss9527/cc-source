var YXB = E((w23, IXB) => {
    var {
        defineProperty: X_1,
        getOwnPropertyDescriptor: zl6,
        getOwnPropertyNames: El6
    } = Object, Ul6 = Object.prototype.hasOwnProperty, wl6 = (A, B) => X_1(A, "name", {
        value: B,
        configurable: !0
    }), $l6 = (A, B) => {
        for (var Q in B) X_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ql6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of El6(B))
                if (!Ul6.call(A, D) && D !== Q) X_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = zl6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Nl6 = (A) => ql6(X_1({}, "__esModule", {
        value: !0
    }), A), FXB = {};
    $l6(FXB, {
        resolveEventStreamSerdeConfig: () => Ll6
    });
    IXB.exports = Nl6(FXB);
    var Ll6 = wl6((A) => Object.assign(A, {
        eventStreamMarshaller: A.eventStreamSerdeProvider(A)
    }), "resolveEventStreamSerdeConfig")
});