var XZ2 = E((aE5, JZ2) => {
    var {
        defineProperty: VL1,
        getOwnPropertyDescriptor: dq4,
        getOwnPropertyNames: cq4
    } = Object, lq4 = Object.prototype.hasOwnProperty, Z30 = (A, B) => VL1(A, "name", {
        value: B,
        configurable: !0
    }), pq4 = (A, B) => {
        for (var Q in B) VL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, iq4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of cq4(B))
                if (!lq4.call(A, D) && D !== Q) VL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, nq4 = (A) => iq4(VL1({}, "__esModule", {
        value: !0
    }), A), YZ2 = {};
    pq4(YZ2, {
        escapeUri: () => WZ2,
        escapeUriPath: () => sq4
    });
    JZ2.exports = nq4(YZ2);
    var WZ2 = Z30((A) => encodeURIComponent(A).replace(/[!'()*]/g, aq4), "escapeUri"),
        aq4 = Z30((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        sq4 = Z30((A) => A.split("/").map(WZ2).join("/"), "escapeUriPath")
});