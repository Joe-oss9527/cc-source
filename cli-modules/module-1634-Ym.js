var Ym = E((Dr2) => {
    var o31 = Dr2,
        JC6 = qI(),
        XC6 = ["double", "float", "int32", "uint32", "sint32", "fixed32", "sfixed32", "int64", "uint64", "sint64", "fixed64", "sfixed64", "bool", "string", "bytes"];

    function t31(A, B) {
        var Q = 0,
            Z = {};
        B |= 0;
        while (Q < A.length) Z[XC6[Q + B]] = A[Q++];
        return Z
    }
    o31.basic = t31([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2]);
    o31.defaults = t31([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, !1, "", JC6.emptyArray, null]);
    o31.long = t31([0, 0, 0, 1, 1], 7);
    o31.mapKey = t31([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2);
    o31.packed = t31([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0])
});