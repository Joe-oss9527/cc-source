var le0 = E((Bt8, ce0) => {
    var {
        defineProperty: OK1,
        getOwnPropertyDescriptor: cb9,
        getOwnPropertyNames: lb9
    } = Object, pb9 = Object.prototype.hasOwnProperty, ib9 = (A, B) => OK1(A, "name", {
        value: B,
        configurable: !0
    }), nb9 = (A, B) => {
        for (var Q in B) OK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ab9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of lb9(B))
                if (!pb9.call(A, D) && D !== Q) OK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = cb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, sb9 = (A) => ab9(OK1({}, "__esModule", {
        value: !0
    }), A), de0 = {};
    nb9(de0, {
        isArrayBuffer: () => rb9
    });
    ce0.exports = sb9(de0);
    var rb9 = ib9((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});