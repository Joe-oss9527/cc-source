var gi2 = E((fi2) => {
    Object.defineProperty(fi2, "__esModule", {
        value: !0
    });
    fi2.parseRetryAfterToMills = fi2.isExportRetryable = void 0;

    function BW6(A) {
        return [429, 502, 503, 504].includes(A)
    }
    fi2.isExportRetryable = BW6;

    function QW6(A) {
        if (A == null) return;
        let B = Number.parseInt(A, 10);
        if (Number.isInteger(B)) return B > 0 ? B * 1000 : -1;
        let Q = new Date(A).getTime() - Date.now();
        if (Q >= 0) return Q;
        return 0
    }
    fi2.parseRetryAfterToMills = QW6
});