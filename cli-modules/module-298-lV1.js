var lV1 = E((Wr0) => {
    Object.defineProperty(Wr0, "__esModule", {
        value: !0
    });
    Wr0.getUUID = void 0;

    function Kk9() {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
        let A = new Date().getTime(),
            B = typeof performance !== "undefined" && performance.now && performance.now() * 1000 || 0;
        return `xxxxxxxx-xxxx-4xxx-${"89ab"[Math.floor(Math.random()*4)]}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, (Z) => {
            let D = Math.random() * 16;
            if (A > 0) D = (A + D) % 16 | 0, A = Math.floor(A / 16);
            else D = (B + D) % 16 | 0, B = Math.floor(B / 16);
            return (Z === "x" ? D : D & 7 | 8).toString(16)
        })
    }
    Wr0.getUUID = Kk9
});