var IZ2 = E((nE5, FZ2) => {
    var {
        defineProperty: XL1,
        getOwnPropertyDescriptor: xq4,
        getOwnPropertyNames: vq4
    } = Object, bq4 = Object.prototype.hasOwnProperty, fq4 = (A, B) => XL1(A, "name", {
        value: B,
        configurable: !0
    }), hq4 = (A, B) => {
        for (var Q in B) XL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gq4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vq4(B))
                if (!bq4.call(A, D) && D !== Q) XL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, uq4 = (A) => gq4(XL1({}, "__esModule", {
        value: !0
    }), A), GZ2 = {};
    hq4(GZ2, {
        isArrayBuffer: () => mq4
    });
    FZ2.exports = uq4(GZ2);
    var mq4 = fq4((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});