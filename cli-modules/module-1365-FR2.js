var FR2 = E((CS5, GR2) => {
    var Vr4 = function A(B) {
        return Kr4(B) && !Cr4(B)
    };

    function Kr4(A) {
        return !!A && typeof A === "object"
    }

    function Cr4(A) {
        var B = Object.prototype.toString.call(A);
        return B === "[object RegExp]" || B === "[object Date]" || Er4(A)
    }
    var Hr4 = typeof Symbol === "function" && Symbol.for,
        zr4 = Hr4 ? Symbol.for("react.element") : 60103;

    function Er4(A) {
        return A.$$typeof === zr4
    }

    function Ur4(A) {
        return Array.isArray(A) ? [] : {}
    }

    function Q31(A, B) {
        return B.clone !== !1 && B.isMergeableObject(A) ? po(Ur4(A), A, B) : A
    }

    function wr4(A, B, Q) {
        return A.concat(B).map(function(Z) {
            return Q31(Z, Q)
        })
    }

    function $r4(A, B) {
        if (!B.customMerge) return po;
        var Q = B.customMerge(A);
        return typeof Q === "function" ? Q : po
    }

    function qr4(A) {
        return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(A).filter(function(B) {
            return Object.propertyIsEnumerable.call(A, B)
        }) : []
    }

    function ZR2(A) {
        return Object.keys(A).concat(qr4(A))
    }

    function DR2(A, B) {
        try {
            return B in A
        } catch (Q) {
            return !1
        }
    }

    function Nr4(A, B) {
        return DR2(A, B) && !(Object.hasOwnProperty.call(A, B) && Object.propertyIsEnumerable.call(A, B))
    }

    function Lr4(A, B, Q) {
        var Z = {};
        if (Q.isMergeableObject(A)) ZR2(A).forEach(function(D) {
            Z[D] = Q31(A[D], Q)
        });
        return ZR2(B).forEach(function(D) {
            if (Nr4(A, D)) return;
            if (DR2(A, D) && Q.isMergeableObject(B[D])) Z[D] = $r4(D, Q)(A[D], B[D], Q);
            else Z[D] = Q31(B[D], Q)
        }), Z
    }

    function po(A, B, Q) {
        Q = Q || {}, Q.arrayMerge = Q.arrayMerge || wr4, Q.isMergeableObject = Q.isMergeableObject || Vr4, Q.cloneUnlessOtherwiseSpecified = Q31;
        var Z = Array.isArray(B),
            D = Array.isArray(A),
            G = Z === D;
        if (!G) return Q31(B, Q);
        else if (Z) return Q.arrayMerge(A, B, Q);
        else return Lr4(A, B, Q)
    }
    po.all = function A(B, Q) {
        if (!Array.isArray(B)) throw new Error("first argument should be an array");
        return B.reduce(function(Z, D) {
            return po(Z, D, Q)
        }, {})
    };
    var Mr4 = po;
    GR2.exports = Mr4
});