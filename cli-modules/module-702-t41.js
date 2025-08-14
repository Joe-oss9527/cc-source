var t41 = E((fxA) => {
    Object.defineProperty(fxA, "__esModule", {
        value: !0
    });
    fxA.observable = void 0;
    fxA.observable = function() {
        return typeof Symbol === "function" && Symbol.observable || "@@observable"
    }()
});