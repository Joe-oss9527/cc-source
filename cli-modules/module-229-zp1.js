var zp1 = E((Vp8, Ti0) => {
    Ti0.exports = xT9;

    function xT9(A, B) {
        var Q = !Array.isArray(A),
            Z = {
                index: 0,
                keyedList: Q || B ? Object.keys(A) : null,
                jobs: {},
                results: Q ? {} : [],
                size: Q ? Object.keys(A).length : A.length
            };
        if (B) Z.keyedList.sort(Q ? B : function(D, G) {
            return B(A[D], A[G])
        });
        return Z
    }
});