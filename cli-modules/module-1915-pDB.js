var pDB = E((cDB) => {
    Object.defineProperty(cDB, "__esModule", {
        value: !0
    });
    cDB.toUtf8 = cDB.fromUtf8 = void 0;
    var yv6 = (A) => {
        let B = [];
        for (let Q = 0, Z = A.length; Q < Z; Q++) {
            let D = A.charCodeAt(Q);
            if (D < 128) B.push(D);
            else if (D < 2048) B.push(D >> 6 | 192, D & 63 | 128);
            else if (Q + 1 < A.length && (D & 64512) === 55296 && (A.charCodeAt(Q + 1) & 64512) === 56320) {
                let G = 65536 + ((D & 1023) << 10) + (A.charCodeAt(++Q) & 1023);
                B.push(G >> 18 | 240, G >> 12 & 63 | 128, G >> 6 & 63 | 128, G & 63 | 128)
            } else B.push(D >> 12 | 224, D >> 6 & 63 | 128, D & 63 | 128)
        }
        return Uint8Array.from(B)
    };
    cDB.fromUtf8 = yv6;
    var kv6 = (A) => {
        let B = "";
        for (let Q = 0, Z = A.length; Q < Z; Q++) {
            let D = A[Q];
            if (D < 128) B += String.fromCharCode(D);
            else if (192 <= D && D < 224) {
                let G = A[++Q];
                B += String.fromCharCode((D & 31) << 6 | G & 63)
            } else if (240 <= D && D < 365) {
                let F = "%" + [D, A[++Q], A[++Q], A[++Q]].map((I) => I.toString(16)).join("%");
                B += decodeURIComponent(F)
            } else B += String.fromCharCode((D & 15) << 12 | (A[++Q] & 63) << 6 | A[++Q] & 63)
        }
        return B
    };
    cDB.toUtf8 = kv6
});