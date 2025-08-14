var gd1 = E((Rx0) => {
    Object.defineProperty(Rx0, "__esModule", {
        value: !0
    });

    function QB9() {
        let A = typeof WeakSet === "function",
            B = A ? new WeakSet : [];

        function Q(D) {
            if (A) {
                if (B.has(D)) return !0;
                return B.add(D), !1
            }
            for (let G = 0; G < B.length; G++)
                if (B[G] === D) return !0;
            return B.push(D), !1
        }

        function Z(D) {
            if (A) B.delete(D);
            else
                for (let G = 0; G < B.length; G++)
                    if (B[G] === D) {
                        B.splice(G, 1);
                        break
                    }
        }
        return [Q, Z]
    }
    Rx0.memoBuilder = QB9
});