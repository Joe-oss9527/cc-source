var bGB = E((zA3, vGB) => {
    var {
        defineProperty: Ck1,
        getOwnPropertyDescriptor: Lb6,
        getOwnPropertyNames: Mb6
    } = Object, Rb6 = Object.prototype.hasOwnProperty, Kz0 = (A, B) => Ck1(A, "name", {
        value: B,
        configurable: !0
    }), Ob6 = (A, B) => {
        for (var Q in B) Ck1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Tb6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Mb6(B))
                if (!Rb6.call(A, D) && D !== Q) Ck1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Lb6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Pb6 = (A) => Tb6(Ck1({}, "__esModule", {
        value: !0
    }), A), _GB = {};
    Ob6(_GB, {
        escapeUri: () => xGB,
        escapeUriPath: () => jb6
    });
    vGB.exports = Pb6(_GB);
    var xGB = Kz0((A) => encodeURIComponent(A).replace(/[!'()*]/g, Sb6), "escapeUri"),
        Sb6 = Kz0((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        jb6 = Kz0((A) => A.split("/").map(xGB).join("/"), "escapeUriPath")
});