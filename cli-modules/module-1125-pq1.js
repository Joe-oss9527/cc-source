var pq1 = E((UH5, Z_) => {
    var ms = t12(),
        {
            toPromise: cq1,
            toSync: lq1,
            toSyncOptions: t40
        } = A02();
    async function B02(A, B) {
        let Q = await cq1(ms.lock)(A, B);
        return cq1(Q)
    }

    function mF4(A, B) {
        let Q = lq1(ms.lock)(A, t40(B));
        return lq1(Q)
    }

    function dF4(A, B) {
        return cq1(ms.unlock)(A, B)
    }

    function cF4(A, B) {
        return lq1(ms.unlock)(A, t40(B))
    }

    function lF4(A, B) {
        return cq1(ms.check)(A, B)
    }

    function pF4(A, B) {
        return lq1(ms.check)(A, t40(B))
    }
    Z_.exports = B02;
    Z_.exports.lock = B02;
    Z_.exports.unlock = dF4;
    Z_.exports.lockSync = mF4;
    Z_.exports.unlockSync = cF4;
    Z_.exports.check = lF4;
    Z_.exports.checkSync = pF4
});