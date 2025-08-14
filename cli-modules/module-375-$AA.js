var $AA = E((wAA) => {
    Object.defineProperty(wAA, "__esModule", {
        value: !0
    });
    wAA.splitStream = Eu9;
    async function Eu9(A) {
        if (typeof A.stream === "function") A = A.stream();
        return A.tee()
    }
});