var H00 = E((tQ5, xRA) => {
    var {
        Blob: NOQ,
        File: LOQ
    } = W1("node:buffer"), {
        kState: oO
    } = ay(), {
        webidl: dN
    } = LY();
    class cN {
        constructor(A, B, Q = {}) {
            let Z = B,
                D = Q.type,
                G = Q.lastModified ?? Date.now();
            this[oO] = {
                blobLike: A,
                name: Z,
                type: D,
                lastModified: G
            }
        }
        stream(...A) {
            return dN.brandCheck(this, cN), this[oO].blobLike.stream(...A)
        }
        arrayBuffer(...A) {
            return dN.brandCheck(this, cN), this[oO].blobLike.arrayBuffer(...A)
        }
        slice(...A) {
            return dN.brandCheck(this, cN), this[oO].blobLike.slice(...A)
        }
        text(...A) {
            return dN.brandCheck(this, cN), this[oO].blobLike.text(...A)
        }
        get size() {
            return dN.brandCheck(this, cN), this[oO].blobLike.size
        }
        get type() {
            return dN.brandCheck(this, cN), this[oO].blobLike.type
        }
        get name() {
            return dN.brandCheck(this, cN), this[oO].name
        }
        get lastModified() {
            return dN.brandCheck(this, cN), this[oO].lastModified
        }
        get[Symbol.toStringTag]() {
            return "File"
        }
    }
    dN.converters.Blob = dN.interfaceConverter(NOQ);

    function MOQ(A) {
        return A instanceof LOQ || A && (typeof A.stream === "function" || typeof A.arrayBuffer === "function") && A[Symbol.toStringTag] === "File"
    }
    xRA.exports = {
        FileLike: cN,
        isFileLike: MOQ
    }
});