var hd1 = E((qx0, XJ1) => {
    Object.defineProperty(qx0, "__esModule", {
        value: !0
    });
    var i29 = fd1();

    function n29() {
        return !i29.isBrowserBundle() && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]"
    }

    function JJ1(A, B) {
        return A.require(B)
    }

    function a29(A) {
        let B;
        try {
            B = JJ1(XJ1, A)
        } catch (Q) {}
        try {
            let {
                cwd: Q
            } = JJ1(XJ1, "process");
            B = JJ1(XJ1, `${Q()}/node_modules/${A}`)
        } catch (Q) {}
        return B
    }
    qx0.dynamicRequire = JJ1;
    qx0.isNodeEnv = n29;
    qx0.loadModule = a29
});