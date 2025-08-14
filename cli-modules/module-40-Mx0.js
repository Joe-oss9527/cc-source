var Mx0 = E((Lx0) => {
    Object.defineProperty(Lx0, "__esModule", {
        value: !0
    });
    var t29 = hd1(),
        Nx0 = _W();

    function e29() {
        return typeof window !== "undefined" && (!t29.isNodeEnv() || AB9())
    }

    function AB9() {
        return Nx0.GLOBAL_OBJ.process !== void 0 && Nx0.GLOBAL_OBJ.process.type === "renderer"
    }
    Lx0.isBrowser = e29
});